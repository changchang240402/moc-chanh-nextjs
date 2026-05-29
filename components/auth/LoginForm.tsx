'use client';

import React, { useState } from 'react';
import { Button, Input, Alert } from '@/components/ui';

interface LoginFormProps {
  onSubmit?: (data: { email: string; password: string }) => Promise<void>;
  isLoading?: boolean;
}

export function LoginForm({ onSubmit, isLoading = false }: LoginFormProps) {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    // Basic validation
    const newErrors: Record<string, string> = {};
    if (!formData.email) newErrors.email = 'Email là bắt buộc';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = 'Email không hợp lệ';
    if (!formData.password) newErrors.password = 'Mật khẩu là bắt buộc';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      await onSubmit?.(formData);
      setMessage({ type: 'success', text: 'Đăng nhập thành công!' });
      setFormData({ email: '', password: '' });
    } catch (err) {
      setMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Đăng nhập thất bại',
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 w-full max-w-md mx-auto">
      {message && (
        <Alert
          variant={message.type}
          message={message.text}
          onClose={() => setMessage(null)}
        />
      )}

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
        required
      />

      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center gap-2">
          <input type="checkbox" className="w-4 h-4 rounded border-border" />
          <span className="text-text-muted">Nhớ tôi</span>
        </label>
        <a href="/forgot-password" className="text-action hover:underline">
          Quên mật khẩu?
        </a>
      </div>

      <Button variant="primary" size="lg" className="w-full" isLoading={isLoading} type="submit">
        Đăng Nhập
      </Button>

      <p className="text-center text-sm text-text-muted">
        Chưa có tài khoản?{' '}
        <a href="/auth/register" className="text-action hover:underline font-semibold">
          Đăng ký ngay
        </a>
      </p>
    </form>
  );
}
