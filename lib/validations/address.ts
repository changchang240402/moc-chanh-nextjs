import { z } from 'zod';

export const CreateAddressSchema = z.object({
  full_name: z
    .string()
    .min(2, 'Tên tối thiểu 2 ký tự')
    .max(100, 'Tên tối đa 100 ký tự'),
  phone: z
    .string()
    .regex(/^(\+84|0)[0-9]{9}$/, 'Số điện thoại không hợp lệ'),
  province: z
    .string()
    .min(2, 'Tỉnh/thành phố tối thiểu 2 ký tự')
    .max(100, 'Tỉnh/thành phố tối đa 100 ký tự'),
  district: z
    .string()
    .min(2, 'Quận/huyện tối thiểu 2 ký tự')
    .max(100, 'Quận/huyện tối đa 100 ký tự'),
  ward: z
    .string()
    .min(2, 'Phường/xã tối thiểu 2 ký tự')
    .max(100, 'Phường/xã tối đa 100 ký tự'),
  address_line: z
    .string()
    .min(5, 'Địa chỉ tối thiểu 5 ký tự')
    .max(500, 'Địa chỉ tối đa 500 ký tự'),
  is_default: z.boolean().optional().default(false),
});

export const UpdateAddressSchema = z.object({
  full_name: z.string().min(2).max(100).optional(),
  phone: z.string().regex(/^(\+84|0)[0-9]{9}$/).optional(),
  province: z.string().min(2).max(100).optional(),
  district: z.string().min(2).max(100).optional(),
  ward: z.string().min(2).max(100).optional(),
  address_line: z.string().min(5).max(500).optional(),
  is_default: z.boolean().optional(),
});

export type CreateAddressInput = z.infer<typeof CreateAddressSchema>;
export type UpdateAddressInput = z.infer<typeof UpdateAddressSchema>;
