'use server';

import { ProductService } from '@/lib/services/product';
import { CreateProductInput, UpdateProductInput, ProductFilterInput } from '@/lib/validations/product';
import { revalidatePath } from 'next/cache';

export type ActionResult<T> = {
  success: boolean;
  data?: T;
  error?: string;
};

/**
 * Tạo sản phẩm mới (Admin)
 */
export async function createProductAction(input: CreateProductInput): Promise<ActionResult<any>> {
  try {
    const { product, error } = await ProductService.createProduct(input);
    if (error) return { success: false, error };

    revalidatePath('/admin/products');
    revalidatePath('/products');
    return { success: true, data: product };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Tạo sản phẩm thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Cập nhật sản phẩm (Admin)
 */
export async function updateProductAction(id: string, input: UpdateProductInput): Promise<ActionResult<any>> {
  try {
    const { product, error } = await ProductService.updateProduct(id, input);
    if (error) return { success: false, error };

    revalidatePath('/admin/products');
    revalidatePath(`/products/${product?.slug}`);
    return { success: true, data: product };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Cập nhật sản phẩm thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Xóa sản phẩm (Admin)
 */
export async function deleteProductAction(id: string): Promise<ActionResult<null>> {
  try {
    const { error } = await ProductService.deleteProduct(id);
    if (error) return { success: false, error };

    revalidatePath('/admin/products');
    revalidatePath('/products');
    return { success: true };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Xóa sản phẩm thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Lấy danh sách sản phẩm (Public)
 */
export async function listProductsAction(input?: ProductFilterInput): Promise<ActionResult<{ products: any[]; total: number }>> {
  try {
    const { products, total, error } = await ProductService.listProducts(input || {});
    if (error) return { success: false, error };

    return { success: true, data: { products, total } };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Lấy danh sách sản phẩm thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Lấy sản phẩm theo slug (Public)
 */
export async function getProductBySlugAction(slug: string): Promise<ActionResult<any>> {
  try {
    const { product, error } = await ProductService.getProductBySlug(slug);
    if (error) return { success: false, error };
    if (!product) return { success: false, error: 'Sản phẩm không tồn tại' };

    return { success: true, data: product };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Lấy sản phẩm thất bại';
    return { success: false, error: errorMessage };
  }
}
