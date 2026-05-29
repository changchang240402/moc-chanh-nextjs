'use server';

import { CategoryService } from '@/lib/services/category';
import { CreateCategoryInput, UpdateCategoryInput, CategoryFilterInput } from '@/lib/validations/category';
import { revalidatePath } from 'next/cache';

export type ActionResult<T> = {
  success: boolean;
  data?: T;
  error?: string;
};

/**
 * Tạo danh mục mới (Admin)
 */
export async function createCategoryAction(input: CreateCategoryInput): Promise<ActionResult<any>> {
  try {
    const { category, error } = await CategoryService.createCategory(input);
    if (error) return { success: false, error };

    revalidatePath('/admin/categories');
    revalidatePath('/');
    return { success: true, data: category };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Tạo danh mục thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Cập nhật danh mục (Admin)
 */
export async function updateCategoryAction(id: string, input: UpdateCategoryInput): Promise<ActionResult<any>> {
  try {
    const { category, error } = await CategoryService.updateCategory(id, input);
    if (error) return { success: false, error };

    revalidatePath('/admin/categories');
    revalidatePath(`/categories/${category?.slug}`);
    return { success: true, data: category };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Cập nhật danh mục thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Xóa danh mục (Admin)
 */
export async function deleteCategoryAction(id: string): Promise<ActionResult<null>> {
  try {
    const { error } = await CategoryService.deleteCategory(id);
    if (error) return { success: false, error };

    revalidatePath('/admin/categories');
    revalidatePath('/');
    return { success: true };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Xóa danh mục thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Lấy danh sách danh mục (Public)
 */
export async function listCategoriesAction(input?: CategoryFilterInput): Promise<ActionResult<{ categories: any[]; total: number }>> {
  try {
    const { categories, total, error } = await CategoryService.listCategories(input);
    if (error) return { success: false, error };

    return { success: true, data: { categories, total } };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Lấy danh sách danh mục thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Lấy danh mục theo slug (Public)
 */
export async function getCategoryBySlugAction(slug: string): Promise<ActionResult<any>> {
  try {
    const { category, error } = await CategoryService.getCategoryBySlug(slug);
    if (error) return { success: false, error };
    if (!category) return { success: false, error: 'Danh mục không tồn tại' };

    return { success: true, data: category };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Lấy danh mục thất bại';
    return { success: false, error: errorMessage };
  }
}
