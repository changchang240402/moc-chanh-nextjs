import { z } from 'zod';

export const CreateProductSchema = z.object({
  category_id: z.string().uuid('Category ID không hợp lệ'),
  name: z
    .string()
    .min(3, 'Tên sản phẩm tối thiểu 3 ký tự')
    .max(255, 'Tên sản phẩm tối đa 255 ký tự'),
  description: z
    .string()
    .min(10, 'Mô tả tối thiểu 10 ký tự')
    .max(2000, 'Mô tả tối đa 2000 ký tự'),
  price: z
    .number()
    .positive('Giá phải lớn hơn 0')
    .finite('Giá không hợp lệ'),
  sale_price: z
    .number()
    .positive('Giá khuyến mãi phải lớn hơn 0')
    .finite('Giá khuyến mãi không hợp lệ')
    .optional()
    .refine((val) => !val || val > 0, 'Giá khuyến mãi phải lớn hơn 0'),
  stock_quantity: z
    .number()
    .int('Số lượng phải là số nguyên')
    .nonnegative('Số lượng không được âm'),
  benefits: z
    .array(z.string().min(1, 'Lợi ích không được để trống'))
    .min(1, 'Phải có ít nhất 1 lợi ích')
    .optional(),
  ingredients: z
    .string()
    .optional(),
  source: z
    .string()
    .min(2, 'Nguồn gốc tối thiểu 2 ký tự')
    .optional(),
  images: z
    .array(z.string().url('URL ảnh không hợp lệ'))
    .min(1, 'Phải có ít nhất 1 ảnh')
    .optional(),
});

export const UpdateProductSchema = CreateProductSchema.partial({
  category_id: true,
  name: true,
  description: true,
  price: true,
  stock_quantity: true,
});

export const ProductFilterSchema = z.object({
  category_id: z.string().uuid().optional(),
  search: z.string().max(100).optional(),
  sort: z.enum(['newest', 'price-asc', 'price-desc', 'popular']).optional(),
  page: z.number().int().positive().optional(),
  limit: z.number().int().positive().max(100).optional(),
});

export type CreateProductInput = z.infer<typeof CreateProductSchema>;
export type UpdateProductInput = z.infer<typeof UpdateProductSchema>;
export type ProductFilterInput = z.infer<typeof ProductFilterSchema>;
