import { z } from 'zod';

export const CreateOrderItemSchema = z.object({
  order_id: z.string().uuid('Order ID không hợp lệ'),
  product_id: z.string().uuid('Product ID không hợp lệ'),
  quantity: z.number().int().positive('Số lượng phải lớn hơn 0'),
  unit_price: z.number().nonnegative('Giá không được âm'),
});

export const UpdateOrderItemSchema = z.object({
  quantity: z.number().int().positive('Số lượng phải lớn hơn 0'),
});

export const OrderItemFilterSchema = z.object({
  order_id: z.string().uuid('Order ID không hợp lệ').optional(),
  product_id: z.string().uuid('Product ID không hợp lệ').optional(),
  page: z.number().int().positive().optional(),
  limit: z.number().int().positive().max(100).optional(),
});

export type CreateOrderItemInput = z.infer<typeof CreateOrderItemSchema>;
export type UpdateOrderItemInput = z.infer<typeof UpdateOrderItemSchema>;
export type OrderItemFilterInput = z.infer<typeof OrderItemFilterSchema>;
