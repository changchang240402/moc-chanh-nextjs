import { z } from 'zod';

export const AddToCartSchema = z.object({
  product_id: z.string().uuid('Product ID không hợp lệ'),
  quantity: z
    .number()
    .int('Số lượng phải là số nguyên')
    .positive('Số lượng phải lớn hơn 0'),
});

export const UpdateCartItemSchema = z.object({
  product_id: z.string().uuid('Product ID không hợp lệ'),
  quantity: z
    .number()
    .int('Số lượng phải là số nguyên')
    .positive('Số lượng phải lớn hơn 0'),
});

export const RemoveFromCartSchema = z.object({
  product_id: z.string().uuid('Product ID không hợp lệ'),
});

export const ClearCartSchema = z.object({});

export type AddToCartInput = z.infer<typeof AddToCartSchema>;
export type UpdateCartItemInput = z.infer<typeof UpdateCartItemSchema>;
export type RemoveFromCartInput = z.infer<typeof RemoveFromCartSchema>;
