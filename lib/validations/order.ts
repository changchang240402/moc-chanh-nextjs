import { z } from 'zod';

export const CreateOrderSchema = z.object({
  address_id: z.string().uuid('Address ID không hợp lệ'),
  payment_method: z
    .enum(['cod', 'bank_transfer', 'credit_card', 'momo', 'vnpay'])
    .default('cod'),
  note: z
    .string()
    .max(500, 'Ghi chú tối đa 500 ký tự')
    .optional(),
  discount: z
    .number()
    .nonnegative('Giảm giá không được âm')
    .optional()
    .default(0),
  shipping_fee: z
    .number()
    .nonnegative('Phí vận chuyển không được âm')
    .optional()
    .default(30000),
});

export const UpdateOrderStatusSchema = z.object({
  status: z.enum(['pending', 'confirmed', 'preparing', 'shipping', 'delivered', 'cancelled']),
});

export const UpdatePaymentStatusSchema = z.object({
  payment_status: z.enum(['pending', 'paid', 'failed']),
});

export const OrderFilterSchema = z.object({
  status: z.enum(['pending', 'confirmed', 'preparing', 'shipping', 'delivered', 'cancelled']).optional(),
  payment_status: z.enum(['pending', 'paid', 'failed']).optional(),
  page: z.number().int().positive().optional(),
  limit: z.number().int().positive().max(100).optional(),
});

export type CreateOrderInput = z.infer<typeof CreateOrderSchema>;
export type UpdateOrderStatusInput = z.infer<typeof UpdateOrderStatusSchema>;
export type UpdatePaymentStatusInput = z.infer<typeof UpdatePaymentStatusSchema>;
export type OrderFilterInput = z.infer<typeof OrderFilterSchema>;
