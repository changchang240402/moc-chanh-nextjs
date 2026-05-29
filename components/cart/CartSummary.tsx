import React from 'react';
import { Card, CardContent, CardFooter } from '@/components/ui';
import { Button } from '@/components/ui/Button';

interface CartSummaryProps {
  subtotal: number;
  discount?: number;
  shippingFee?: number;
  itemCount: number;
  onCheckout?: () => void;
  isLoading?: boolean;
}

export function CartSummary({
  subtotal,
  discount = 0,
  shippingFee = 30000,
  itemCount,
  onCheckout,
  isLoading,
}: CartSummaryProps) {
  const total = subtotal - discount + shippingFee;

  return (
    <Card>
      <CardContent className="space-y-4">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-text-muted">Tạm tính ({itemCount} sản phẩm)</span>
            <span className="font-semibold">{subtotal.toLocaleString('vi-VN')}₫</span>
          </div>

          {discount > 0 && (
            <div className="flex justify-between text-green-600">
              <span>Giảm giá</span>
              <span>-{discount.toLocaleString('vi-VN')}₫</span>
            </div>
          )}

          <div className="flex justify-between">
            <span className="text-text-muted">Phí vận chuyển</span>
            <span className="font-semibold">{shippingFee.toLocaleString('vi-VN')}₫</span>
          </div>

          <div className="border-t border-border pt-2 flex justify-between text-lg font-bold">
            <span>Tổng cộng</span>
            <span className="text-action">{total.toLocaleString('vi-VN')}₫</span>
          </div>
        </div>
      </CardContent>

      <CardFooter>
        <Button
          variant="primary"
          size="lg"
          onClick={onCheckout}
          isLoading={isLoading}
          className="w-full"
        >
          Thanh toán
        </Button>
      </CardFooter>
    </Card>
  );
}
