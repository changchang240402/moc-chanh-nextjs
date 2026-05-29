import { CreateProductSchema, UpdateProductSchema, ProductFilterSchema, CreateProductInput, UpdateProductInput, ProductFilterInput } from '@/lib/validations/product';
import { ProductRepository } from '@/lib/repositories/product';
import { generateSlug } from '@/lib/utils';
import { Database } from '@/lib/database.types';

type Product = Database['public']['Tables']['products']['Row'];

export class ProductService {
  /**
   * Tạo sản phẩm mới
   */
  static async createProduct(input: CreateProductInput): Promise<{ product: Product | null; error: string | null }> {
    try {
      // Validate input
      const validated = CreateProductSchema.parse(input);

      // Generate slug
      const slug = generateSlug(validated.name);

      // Check if slug already exists
      const slugExists = await ProductRepository.slugExists(slug);
      if (slugExists) {
        return { product: null, error: 'Tên sản phẩm đã tồn tại' };
      }

      // Create product
      const product = await ProductRepository.create({
        ...validated,
        slug,
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });

      return { product, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Tạo sản phẩm thất bại';
      return { product: null, error: errorMessage };
    }
  }

  /**
   * Lấy sản phẩm theo ID
   */
  static async getProductById(id: string): Promise<{ product: Product | null; error: string | null }> {
    try {
      const product = await ProductRepository.findById(id);
      return { product, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Lấy sản phẩm thất bại';
      return { product: null, error: errorMessage };
    }
  }

  /**
   * Lấy sản phẩm theo slug
   */
  static async getProductBySlug(slug: string): Promise<{ product: Product | null; error: string | null }> {
    try {
      const product = await ProductRepository.findBySlug(slug);
      return { product, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Lấy sản phẩm thất bại';
      return { product: null, error: errorMessage };
    }
  }

  /**
   * Danh sách sản phẩm
   */
  static async listProducts(input: ProductFilterInput): Promise<{ products: Product[]; total: number; error: string | null }> {
    try {
      // Validate input
      const validated = ProductFilterSchema.parse(input);

      // Get products
      const { data, total } = await ProductRepository.findMany({
        category_id: validated.category_id,
        search: validated.search,
        page: validated.page,
        limit: validated.limit,
        is_active: true,
      });

      return { products: data, total, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Lấy danh sách sản phẩm thất bại';
      return { products: [], total: 0, error: errorMessage };
    }
  }

  /**
   * Cập nhật sản phẩm
   */
  static async updateProduct(id: string, input: UpdateProductInput): Promise<{ product: Product | null; error: string | null }> {
    try {
      // Validate input
      const validated = UpdateProductSchema.parse(input);

      // Get current product
      const currentProduct = await ProductRepository.findById(id);
      if (!currentProduct) {
        return { product: null, error: 'Sản phẩm không tồn tại' };
      }

      // Update slug if name changed
      let dataToUpdate: Record<string, any> = validated;
      if (validated.name && validated.name !== currentProduct.name) {
        const slug = generateSlug(validated.name);
        const slugExists = await ProductRepository.slugExists(slug, id);
        if (slugExists) {
          return { product: null, error: 'Tên sản phẩm đã tồn tại' };
        }
        dataToUpdate.slug = slug;
      }

      dataToUpdate.updated_at = new Date().toISOString();

      // Update product
      const product = await ProductRepository.update(id, dataToUpdate);

      return { product, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Cập nhật sản phẩm thất bại';
      return { product: null, error: errorMessage };
    }
  }

  /**
   * Xóa sản phẩm
   */
  static async deleteProduct(id: string): Promise<{ error: string | null }> {
    try {
      const product = await ProductRepository.findById(id);
      if (!product) {
        return { error: 'Sản phẩm không tồn tại' };
      }

      await ProductRepository.delete(id);
      return { error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Xóa sản phẩm thất bại';
      return { error: errorMessage };
    }
  }
}
