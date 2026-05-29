'use client';

import React from 'react';
import { Card, Badge } from '@/components/ui';

interface ReviewProps {
  authorName: string;
  rating: number;
  comment: string;
  date: string;
  isVerified?: boolean;
}

export function ReviewCard({ authorName, rating, comment, date, isVerified }: ReviewProps) {
  return (
    <Card className="p-4">
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-semibold text-text-primary">{authorName}</h4>
            {isVerified && <Badge variant="success" size="sm">✓ Đã mua</Badge>}
          </div>
          <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className="text-lg">
                {i < rating ? '★' : '☆'}
              </span>
            ))}
          </div>
        </div>
        <span className="text-xs text-text-muted">{date}</span>
      </div>
      <p className="text-sm text-text-primary leading-relaxed">{comment}</p>
    </Card>
  );
}

interface ReviewFormProps {
  onSubmit?: (data: { rating: number; comment: string }) => Promise<void>;
  isLoading?: boolean;
}

export function ReviewForm({ onSubmit, isLoading }: ReviewFormProps) {
  const [rating, setRating] = React.useState(5);
  const [comment, setComment] = React.useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit?.({ rating, comment });
    setRating(5);
    setComment('');
  };

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-text-primary mb-4">Đánh giá sản phẩm</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Rating */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">Xếp hạng</label>
          <div className="flex gap-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setRating(i + 1)}
                className="text-3xl transition-colors hover:text-action"
              >
                {i < rating ? '★' : '☆'}
              </button>
            ))}
          </div>
        </div>

        {/* Comment */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">Bình luận</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Chia sẻ trải nghiệm của bạn với sản phẩm này..."
            className="w-full px-4 py-2.5 rounded-12 border-2 border-border focus:border-accent focus:outline-none resize-none"
            rows={4}
            required
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full px-4 py-2.5 bg-action hover:bg-action-hover text-white rounded-12 font-semibold disabled:opacity-50 transition-colors"
        >
          {isLoading ? 'Đang gửi...' : 'Gửi đánh giá'}
        </button>
      </form>
    </Card>
  );
}
