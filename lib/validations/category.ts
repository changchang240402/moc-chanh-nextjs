import { z } from 'zod';

export const CreateCategorySchema = z.object({
  parent_id: z.string().uuid().optional().nullable(),
  name: z
    .string()
    .min(2, 'Tên danh mục tối thiểu 2 ký tự')
    .max(100, 'Tên danh mục tối đa 100 ký tự'),
  description: z
    .string()
    .max(500, 'Mô tả tối đa 500 ký tự')
    .optional(),
  image_url: z
    .string()
    .url('URL ảnh không hợp lệ')
    .optional(),
  sort_order: z
    .number()
    .int('Thứ tự phải là số nguyên')
    .nonnegative('Thứ tự không được âm')
    .optional()
    .default(0),
});

export const UpdateCategorySchema = CreateCategorySchema.partial({
  name: true,
});

export const CategoryFilterSchema = z.object({
  parent_id: z.string().uuid().optional().nullable(),
  search: z.string().max(100).optional(),
  page: z.number().int().positive().optional(),
  limit: z.number().int().positive().max(100).optional(),
});

export type CreateCategoryInput = z.infer<typeof CreateCategorySchema>;
export type UpdateCategoryInput = z.infer<typeof UpdateCategorySchema>;
export type CategoryFilterInput = z.infer<typeof CategoryFilterSchema>;
