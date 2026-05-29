'use server';

import { AddressService } from '@/lib/services/address';
import { CreateAddressInput, UpdateAddressInput } from '@/lib/validations/address';
import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

export type ActionResult<T> = {
  success: boolean;
  data?: T;
  error?: string;
};

/**
 * Lấy user hiện tại
 */
async function getCurrentUser() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return user;
}

/**
 * Tạo địa chỉ
 */
export async function createAddressAction(input: CreateAddressInput): Promise<ActionResult<any>> {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: 'Vui lòng đăng nhập' };

    const { address, error } = await AddressService.createAddress(user.id, input);
    if (error) return { success: false, error };

    revalidatePath('/profile/addresses');
    revalidatePath('/checkout');
    return { success: true, data: address };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Tạo địa chỉ thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Cập nhật địa chỉ
 */
export async function updateAddressAction(id: string, input: UpdateAddressInput): Promise<ActionResult<any>> {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: 'Vui lòng đăng nhập' };

    const { address, error } = await AddressService.updateAddress(id, user.id, input);
    if (error) return { success: false, error };

    revalidatePath('/profile/addresses');
    revalidatePath('/checkout');
    return { success: true, data: address };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Cập nhật địa chỉ thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Xóa địa chỉ
 */
export async function deleteAddressAction(id: string): Promise<ActionResult<null>> {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: 'Vui lòng đăng nhập' };

    const { error } = await AddressService.deleteAddress(id, user.id);
    if (error) return { success: false, error };

    revalidatePath('/profile/addresses');
    revalidatePath('/checkout');
    return { success: true };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Xóa địa chỉ thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Lấy danh sách địa chỉ
 */
export async function listAddressesAction(): Promise<ActionResult<any[]>> {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: 'Vui lòng đăng nhập' };

    const { addresses, error } = await AddressService.listUserAddresses(user.id);
    if (error) return { success: false, error };

    return { success: true, data: addresses };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Lấy danh sách địa chỉ thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Lấy địa chỉ mặc định
 */
export async function getDefaultAddressAction(): Promise<ActionResult<any>> {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: 'Vui lòng đăng nhập' };

    const { address, error } = await AddressService.getDefaultAddress(user.id);
    if (error) return { success: false, error };

    return { success: true, data: address };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Lấy địa chỉ mặc định thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Đặt địa chỉ làm mặc định
 */
export async function setDefaultAddressAction(addressId: string): Promise<ActionResult<any>> {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: 'Vui lòng đăng nhập' };

    const { address, error } = await AddressService.setDefaultAddress(user.id, addressId);
    if (error) return { success: false, error };

    revalidatePath('/profile/addresses');
    revalidatePath('/checkout');
    return { success: true, data: address };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Đặt địa chỉ mặc định thất bại';
    return { success: false, error: errorMessage };
  }
}
