import { CreateAddressSchema, UpdateAddressSchema, CreateAddressInput, UpdateAddressInput } from '@/lib/validations/address';
import { AddressRepository } from '@/lib/repositories/address';
import { Database } from '@/lib/database.types';

type Address = Database['public']['Tables']['addresses']['Row'];

export class AddressService {
  /**
   * Tạo địa chỉ mới (tối đa 5 địa chỉ/user)
   */
  static async createAddress(userId: string, input: CreateAddressInput): Promise<{ address: Address | null; error: string | null }> {
    try {
      // Validate input
      const validated = CreateAddressSchema.parse(input);

      // Check address count limit (max 5 per user)
      const userAddresses = await AddressRepository.findByUserId(userId);
      if (userAddresses.length >= 5) {
        return { address: null, error: 'Bạn chỉ có thể tạo tối đa 5 địa chỉ' };
      }

      // If no default address exists, set this as default
      const hasDefault = userAddresses.some(addr => addr.is_default);
      const isDefault = !hasDefault;

      // Create address
      const address = await AddressRepository.create({
        ...validated,
        user_id: userId,
        is_default: isDefault,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });

      return { address, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Tạo địa chỉ thất bại';
      return { address: null, error: errorMessage };
    }
  }

  /**
   * Lấy địa chỉ theo ID
   */
  static async getAddressById(id: string): Promise<{ address: Address | null; error: string | null }> {
    try {
      const address = await AddressRepository.findById(id);
      return { address, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Lấy địa chỉ thất bại';
      return { address: null, error: errorMessage };
    }
  }

  /**
   * Danh sách địa chỉ của user
   */
  static async listUserAddresses(userId: string): Promise<{ addresses: Address[]; error: string | null }> {
    try {
      const addresses = await AddressRepository.findByUserId(userId);
      return { addresses, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Lấy danh sách địa chỉ thất bại';
      return { addresses: [], error: errorMessage };
    }
  }

  /**
   * Lấy địa chỉ mặc định
   */
  static async getDefaultAddress(userId: string): Promise<{ address: Address | null; error: string | null }> {
    try {
      const address = await AddressRepository.findDefaultByUserId(userId);
      return { address, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Lấy địa chỉ mặc định thất bại';
      return { address: null, error: errorMessage };
    }
  }

  /**
   * Cập nhật địa chỉ
   */
  static async updateAddress(id: string, userId: string, input: UpdateAddressInput): Promise<{ address: Address | null; error: string | null }> {
    try {
      // Validate input
      const validated = UpdateAddressSchema.parse(input);

      // Check ownership
      const belongs = await AddressRepository.belongsToUser(id, userId);
      if (!belongs) {
        return { address: null, error: 'Địa chỉ không tồn tại hoặc không có quyền chỉnh sửa' };
      }

      // Update address
      const address = await AddressRepository.update(id, {
        ...validated,
        updated_at: new Date().toISOString(),
      });

      return { address, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Cập nhật địa chỉ thất bại';
      return { address: null, error: errorMessage };
    }
  }

  /**
   * Xóa địa chỉ
   */
  static async deleteAddress(id: string, userId: string): Promise<{ error: string | null }> {
    try {
      // Check ownership
      const belongs = await AddressRepository.belongsToUser(id, userId);
      if (!belongs) {
        return { error: 'Địa chỉ không tồn tại hoặc không có quyền xóa' };
      }

      // Delete address
      await AddressRepository.delete(id);
      return { error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Xóa địa chỉ thất bại';
      return { error: errorMessage };
    }
  }

  /**
   * Đặt địa chỉ làm mặc định
   */
  static async setDefaultAddress(userId: string, addressId: string): Promise<{ address: Address | null; error: string | null }> {
    try {
      // Check ownership
      const belongs = await AddressRepository.belongsToUser(addressId, userId);
      if (!belongs) {
        return { address: null, error: 'Địa chỉ không tồn tại' };
      }

      // Set as default
      const address = await AddressRepository.setDefault(userId, addressId);
      return { address, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Đặt địa chỉ mặc định thất bại';
      return { address: null, error: errorMessage };
    }
  }
}
