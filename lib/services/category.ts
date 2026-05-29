import { CreateCategorySchema, UpdateCategorySchema, CategoryFilterSchema, CreateCategoryInput, UpdateCategoryInput, CategoryFilterInput } from '@/lib/validations/category';
import { CategoryRepository } from '@/lib/repositories/category';
import { generateSlug } from '@/lib/utils';
import { Database } from '@/lib/database.types';

type Category = Database['public']['Tables']['categories']['Row'];

export class CategoryService {
  /**
   * Tạo danh mục mới
   */
  static async createCategory(input: CreateCategoryInput): Promise<{ category: Category | null; error: string | null }> {
    try {
      // Validate input
      const validated = CreateCategorySchema.parse(input);

      // Generate slug
      const slug = generateSlug(validated.name);

      // Check if slug already exists
      const slugExists = await CategoryRepository.slugExists(slug);
      if (slugExists) {
        return { category: null, error: 'Tên danh mục đã tồn tại' };
      }

      // Create category
      const category = await CategoryRepository.create({
        ...validated,
        slug,
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });

      return { category, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Tạo danh mục thất bại';
      return { category: null, error: errorMessage };
    }
  }

  /**
   * Lấy danh mục theo ID
   */
  static async getCategoryById(id: string): Promise<{ category: Category | null; error: string | null }> {
    try {
      const category = await CategoryRepository.findById(id);
      return { category, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Lấy danh mục thất bại';
      return { category: null, error: errorMessage };
    }
  }

  /**
   * Lấy danh mục theo slug
   */
  static async getCategoryBySlug(slug: string): Promise<{ category: Category | null; error: string | null }> {
    try {
      const category = await CategoryRepository.findBySlug(slug);
      return { category, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Lấy danh mục thất bại';
      return { category: null, error: errorMessage };
    }
  }

  /**
   * Danh sách danh mục
   */
  static async listCategories(input?: CategoryFilterInput): Promise<{ categories: Category[]; total: number; error: string | null }> {
    try {
      // Validate input if provided
      const validated = input ? CategoryFilterSchema.parse(input) : {};

      // Get categories
      const { data, total } = await CategoryRepository.findMany({
        parent_id: (validated as any).parent_id,
        page: (validated as any).page,
        limit: (validated as any).limit,
        is_active: true,
      });

      return { categories: data, total, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Lấy danh sách danh mục thất bại';
      return { categories: [], total: 0, error: errorMessage };
    }
  }

  /**
   * Cập nhật danh mục
   */
  static async updateCategory(id: string, input: UpdateCategoryInput): Promise<{ category: Category | null; error: string | null }> {
    try {
      // Validate input
      const validated = UpdateCategorySchema.parse(input);

      // Get current category
      const currentCategory = await CategoryRepository.findById(id);
      if (!currentCategory) {
        return { category: null, error: 'Danh mục không tồn tại' };
      }

      // Update slug if name changed
      let dataToUpdate: Record<string, any> = validated;
      if (validated.name && validated.name !== currentCategory.name) {
        const slug = generateSlug(validated.name);
        const slugExists = await CategoryRepository.slugExists(slug, id);
        if (slugExists) {
          return { category: null, error: 'Tên danh mục đã tồn tại' };
        }
        dataToUpdate.slug = slug;
      }

      dataToUpdate.updated_at = new Date().toISOString();

      // Update category
      const category = await CategoryRepository.update(id, dataToUpdate);

      return { category, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Cập nhật danh mục thất bại';
      return { category: null, error: errorMessage };
    }
  }

  /**
   * Xóa danh mục
   */
  static async deleteCategory(id: string): Promise<{ error: string | null }> {
    try {
      const category = await CategoryRepository.findById(id);
      if (!category) {
        return { error: 'Danh mục không tồn tại' };
      }

      await CategoryRepository.delete(id);
      return { error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Xóa danh mục thất bại';
      return { error: errorMessage };
    }
  }
}
