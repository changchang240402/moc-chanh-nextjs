'use client';

import React, { useState } from 'react';
import { Button, Input, Alert } from '@/components/ui';

interface RegisterFormProps {
  onSubmit?: (data: { email: string; password: string; confirmPassword: string; fullName: string }) => Promise<void>;
  isLoading?: boolean;
}

export function RegisterForm({ onSubmit, isLoading = false }: RegisterFormProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    const newErrors: Record<string, string> = {};
    if (!formData.fullName) newErrors.fullName = 'Tên là bắt buộc';
    if (!formData.email) newErrors.email = 'Email là bắt buộc';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = 'Email không hợp lệ';
    if (!formData.password) newErrors.password = 'Mật khẩu là bắt buộc';
    else if (formData.password.length < 8)
      newErrors.password = 'Mật khẩu phải có ít nhất 8 ký tự';
    if (!formData.confirmPassword) newErrors.confirmPassword = 'Xác nhận mật khẩu là bắt buộc';
    else if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = 'Mật khẩu không khớp';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      await onSubmit?.(formData);
      setMessage({ type: 'success', text: 'Đăng ký thành công! Vui lòng đăng nhập.' });
      setFormData({ fullName: '', email: '', password: '', confirmPassword: '' });
    } catch (err) {
      setMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Đăng ký thất bại',
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 w-full max-w-md mx-auto">
      {message && (
        <Alert
          variant={message.type}
          message={message.text}
          onClose={() => setMessage(null)}
        />
      )}

      <Input
        name="fullName"
        label="Họ và tên"
        placeholder="Nguyễn Văn A"
        value={formData.fullName}
        onChange={handleChange}
        error={errors.fullName}
        required
      />

      <Input
        name="email"
        type="email"
        label="Email"
        placeholder="your@email.com"
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
        required
      />

      <Input
        name="password"
        type="password"
        label="Mật khẩu"
        placeholder="••••••••"
        value={formData.password}
        onChange={handleChange}
        error={errors.password}
        helperText="Tối thiểu 8 ký tự"
        required
      />

      <Input
        name="confirmPassword"
        type="password"
        label="Xác nhận mật khẩu"
        placeholder="••••••••"
        value={formData.confirmPassword}
        onChange={handleChange}
        error={errors.confirmPassword}
        required
      />

      <label className="flex items-center gap-2">
        <input type="checkbox" className="w-4 h-4 rounded border-border" required />
        <span className="text-sm text-text-muted">
          Tôi đồng ý với{' '}
          <a href="/terms" className="text-action hover:underline">
            Điều khoản sử dụng
          </a>
        </span>
      </label>

      <Button variant="primary" size="lg" className="w-full" isLoading={isLoading} type="submit">
        Đăng Ký
      </Button>

      <p className="text-center text-sm text-text-muted">
        Đã có tài khoản?{' '}
        <a href="/login" className="text-action hover:underline font-semibold">
          Đăng nhập ngay
        </a>
      </p>
    </form>
  );
}
