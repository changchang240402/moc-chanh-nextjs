import { z } from 'zod';

export const CreateReviewSchema = z.object({
  product_id: z.string().uuid('Product ID không hợp lệ'),
  rating: z
    .number()
    .int('Đánh giá phải là số nguyên')
    .min(1, 'Đánh giá tối thiểu 1 sao')
    .max(5, 'Đánh giá tối đa 5 sao'),
  comment: z
    .string()
    .min(5, 'Bình luận tối thiểu 5 ký tự')
    .max(1000, 'Bình luận tối đa 1000 ký tự'),
  images: z
    .array(z.string().url('URL ảnh không hợp lệ'))
    .max(5, 'Tối đa 5 ảnh')
    .optional(),
});

export const UpdateReviewSchema = z.object({
  rating: z
    .number()
    .int('Đánh giá phải là số nguyên')
    .min(1, 'Đánh giá tối thiểu 1 sao')
    .max(5, 'Đánh giá tối đa 5 sao')
    .optional(),
  comment: z
    .string()
    .min(5, 'Bình luận tối thiểu 5 ký tự')
    .max(1000, 'Bình luận tối đa 1000 ký tự')
    .optional(),
});

export const ReviewFilterSchema = z.object({
  product_id: z.string().uuid('Product ID không hợp lệ').optional(),
  rating: z.number().int().min(1).max(5).optional(),
  page: z.number().int().positive().optional(),
  limit: z.number().int().positive().max(100).optional(),
});

export type CreateReviewInput = z.infer<typeof CreateReviewSchema>;
export type UpdateReviewInput = z.infer<typeof UpdateReviewSchema>;
export type ReviewFilterInput = z.infer<typeof ReviewFilterSchema>;
