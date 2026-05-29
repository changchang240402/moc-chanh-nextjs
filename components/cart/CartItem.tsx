import React from 'react';
import Image from 'next/image';
import { Card } from '@/components/ui';

interface CartItemProps {
  productName: string;
  price: number;
  quantity: number;
  image: string;
  onQuantityChange?: (quantity: number) => void;
  onRemove?: () => void;
}

export function CartItem({
  productName,
  price,
  quantity,
  image,
  onQuantityChange,
  onRemove,
}: CartItemProps) {
  const total = price * quantity;

  return (
    <Card className="p-4">
      <div className="flex gap-4">
        {/* Image */}
        <div className="w-24 h-24 rounded-12 bg-bg-primary overflow-hidden shrink-0 relative">
          <Image src={image} alt={productName} fill className="w-full h-full object-cover" />
        </div>

        {/* Info */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h3 className="font-semibold text-text-primary">{productName}</h3>
            <p className="text-sm text-text-muted mt-1">
              {price.toLocaleString('vi-VN')}₫ x {quantity}
            </p>
          </div>

          <p className="text-lg font-bold text-action">{total.toLocaleString('vi-VN')}₫</p>
        </div>

        {/* Actions */}
        <div className="flex flex-col items-center justify-between">
          <div className="flex items-center border border-border rounded-12">
            <button
              onClick={() => onQuantityChange?.(Math.max(1, quantity - 1))}
              className="px-2 py-1 text-text-muted hover:text-action"
            >
              −
            </button>
            <span className="px-3 py-1 text-sm font-semibold border-l border-r border-border">
              {quantity}
            </span>
            <button
              onClick={() => onQuantityChange?.(quantity + 1)}
              className="px-2 py-1 text-text-muted hover:text-action"
            >
              +
            </button>
          </div>

          <button
            onClick={onRemove}
            className="text-red-500 hover:text-red-700 text-sm font-semibold mt-2"
          >
            Xoá
          </button>
        </div>
      </div>
    </Card>
  );
}
