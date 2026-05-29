import { Suspense } from 'react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui';
import { Badge } from '@/components/ui/Badge';
import Link from 'next/link';
import { getOrdersByStatusAction, getOrdersGroupedByStatusAction } from '@/lib/actions/order';

interface OrderItem {
  id: string;
  product_id: string;
  quantity: number;
  unit_price: number;
  total_price: number;
  products?: {
    name: string;
    slug: string;
    images: string[];
  };
}

interface Order {
  id: string;
  order_code: string;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  created_at: string;
  subtotal: number;
  discount: number;
  shipping_fee: number;
  total: number;
  payment_status: string;
  order_items?: OrderItem[];
}

const statusConfig = {
  pending: { label: 'Chờ xác nhận', color: 'bg-yellow-100 text-yellow-800', icon: '⏳' },
  confirmed: { label: 'Đã xác nhận', color: 'bg-blue-100 text-blue-800', icon: '✓' },
  processing: { label: 'Đang xử lý', color: 'bg-purple-100 text-purple-800', icon: '⚙️' },
  shipped: { label: 'Đang giao', color: 'bg-cyan-100 text-cyan-800', icon: '📦' },
  delivered: { label: 'Đã giao', color: 'bg-green-100 text-green-800', icon: '✓✓' },
  cancelled: { label: 'Đã hủy', color: 'bg-red-100 text-red-800', icon: '✕' },
};

const STATUS_KEYS = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'] as const;

async function StatusGroupContent({ statusKey, initialPage = 1 }: { statusKey: string; initialPage?: number }) {
  const result = await getOrdersByStatusAction(statusKey, initialPage);
  
  if (!result.success || !result.data) {
    return <div className="text-red-600">{result.error || 'Lỗi tải đơn hàng'}</div>;
  }

  const { orders, totalPages, currentPage } = result.data;
  
  if (orders.length === 0) {
    return (
      <Card className="border-2 border-dashed border-(--line-moss)">
        <CardContent className="py-8 text-center">
          <p className="text-3xl mb-3">📭</p>
          <p className="text-(--sage-green)">Không có đơn hàng ở trạng thái này</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {orders.map((order: Order) => (
        <Card key={order.id} className="border border-(--line-moss) hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <div className="grid gap-6 md:grid-cols-3">
              {/* Left - Order Info */}
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-(--sage-green) font-medium">Mã đơn hàng</p>
                  <p className="text-lg font-bold text-(--forest-green)">
                    {order.order_code || order.id.slice(0, 8).toUpperCase()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-(--sage-green) font-medium">Ngày đặt</p>
                  <p className="text-(--forest-green) font-medium">
                    {new Date(order.created_at).toLocaleDateString('vi-VN', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-(--sage-green) font-medium">Trạng thái thanh toán</p>
                  <Badge
                    variant={
                      order.payment_status === 'paid'
                        ? 'success'
                        : order.payment_status === 'pending'
                          ? 'warning'
                          : 'error'
                    }
                  >
                    {order.payment_status === 'paid'
                      ? 'Đã thanh toán'
                      : order.payment_status === 'pending'
                        ? 'Chưa thanh toán'
                        : 'Hoàn tiền'}
                  </Badge>
                </div>
              </div>

              {/* Middle - Items Preview */}
              <div className="space-y-2">
                <p className="text-sm text-(--sage-green) font-medium">
                  Sản phẩm ({order.order_items?.length || 0})
                </p>
                <div className="space-y-1">
                  {order.order_items && order.order_items.length > 0 ? (
                    <>
                      {order.order_items.slice(0, 2).map(item => (
                        <p key={item.id} className="text-sm text-(--forest-green)">
                          {item.products?.name || 'Sản phẩm'} <span className="text-(--sage-green)">x{item.quantity}</span>
                        </p>
                      ))}
                      {order.order_items.length > 2 && (
                        <p className="text-sm text-(--sage-green) italic">
                          +{order.order_items.length - 2} sản phẩm khác
                        </p>
                      )}
                    </>
                  ) : (
                    <p className="text-sm text-(--sage-green) italic">Không có sản phẩm</p>
                  )}
                </div>
              </div>

              {/* Right - Price and Action */}
              <div className="flex flex-col items-end justify-between">
                <div className="text-right">
                  <p className="text-sm text-(--sage-green) font-medium mb-1">Thành tiền</p>
                  <p className="text-3xl font-bold text-(--forest-green)">
                    {order.total.toLocaleString('vi-VN')}₫
                  </p>
                  <p className="text-xs text-(--sage-green) mt-1">
                    Tạm tính: {order.subtotal.toLocaleString('vi-VN')}₫
                  </p>
                </div>
                <Link href={`/orders/${order.order_code}`}>
                  <Button variant="outline" size="sm">
                    Chi tiết →
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <PaginationControls
          statusKey={statusKey}
          currentPage={currentPage}
          totalPages={totalPages}
        />
      )}
    </div>
  );
}

function PaginationControls({ statusKey, currentPage, totalPages }: { statusKey: string; currentPage: number; totalPages: number }) {
  return (
    <div className="flex items-center justify-center gap-2 mt-6 pt-6 border-t border-(--line-moss)">
      <Link href={`/orders?status=${statusKey}&page=${Math.max(1, currentPage - 1)}`}>
        <Button variant="outline" size="sm" disabled={currentPage === 1}>
          ← Trước
        </Button>
      </Link>

      <div className="flex items-center gap-2">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
          <Link key={page} href={`/orders?status=${statusKey}&page=${page}`}>
            <button
              className={`w-8 h-8 rounded text-sm font-medium transition-colors ${
                currentPage === page
                  ? 'bg-(--forest-green) text-white'
                  : 'border border-(--line-moss) text-(--forest-green) hover:bg-(--sage-green)/10'
              }`}
            >
              {page}
            </button>
          </Link>
        ))}
      </div>

      <Link href={`/orders?status=${statusKey}&page=${Math.min(totalPages, currentPage + 1)}`}>
        <Button variant="outline" size="sm" disabled={currentPage === totalPages}>
          Sau →
        </Button>
      </Link>
    </div>
  );
}

export default async function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; page?: string }>;
}) {
  const params = await searchParams;
  const selectedStatus = params.status || 'pending';
  const currentPage = parseInt(params.page || '1', 10);

  // Get status counts for timeline
  const countsResult = await getOrdersGroupedByStatusAction();
  const statusCounts = countsResult.success && countsResult.data ? countsResult.data.statusCounts : {};

  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,#FAF7F2_0%,#EEF2E8_55%,#F5F0E8_100%)]">
      {/* Header Section */}
      <section className="relative border-b border-(--line-moss) bg-(--cream-white) py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row mb-8">
            <div>
              <h1 className="text-4xl font-bold text-(--forest-green) font-general-sans">
                Đơn Hàng Của Tôi
              </h1>
            </div>
            <Link href="/products">
              <Button variant="secondary" size="lg">
                ← Tiếp tục mua sắm
              </Button>
            </Link>
          </div>

          {/* Order Status Timeline */}
          <div className="mt-8 pt-8 border-t border-(--line-moss)">
            <p className="text-sm font-semibold text-(--sage-green) mb-6 uppercase tracking-wide">
              Tiến trình đơn hàng
            </p>

            {/* Timeline Container */}
            <div className="relative px-6">
              {/* Animated Connecting Lines */}
              <div className="absolute top-4 left-0 right-0 w-full pointer-events-none" style={{ height: '24px' }}>
                <svg
                  className="w-full h-full"
                  style={{ overflow: 'visible' }}
                  preserveAspectRatio="none"
                >
                  <style>{`
                    @keyframes dashAnimation {
                      to {
                        stroke-dashoffset: -8;
                      }
                    }
                    .animated-line {
                      animation: dashAnimation 1s linear infinite;
                      stroke-dasharray: 5, 5;
                      stroke-linecap: round;
                    }
                  `}</style>
                  <line
                    x1="4%"
                    y1="12"
                    x2="83%"
                    y2="12"
                    stroke="#8B9E85"
                    strokeWidth="2"
                    opacity="0.4"
                    className="animated-line"
                  />
                </svg>
              </div>

              {/* Timeline Items */}
              <div className="flex justify-between items-start gap-1 relative z-10">
                {STATUS_KEYS.map(key => (
                  <div key={key} className="flex flex-col items-center flex-1">
                    <Link href={`/orders?status=${key}`}>
                      <button
                        className={`relative mb-3 transition-all ${selectedStatus === key ? 'scale-110' : 'hover:scale-105'}`}
                      >
                        <div className={`flex items-center justify-center h-12 w-12 rounded-full ${
                          key === 'cancelled' ? 'bg-red-50 border-red-400' : 'bg-white border-(--sage-green)'
                        } border-2 shadow-md hover:shadow-lg transition-shadow cursor-pointer`}>
                          <span className="text-lg">{statusConfig[key as keyof typeof statusConfig]?.icon}</span>
                        </div>
                        {(statusCounts[key] || 0) > 0 && (
                          <span className={`absolute -top-2 -right-2 ${
                            key === 'cancelled' ? 'bg-red-600' : 'bg-(--forest-green)'
                          } text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center`}>
                            {statusCounts[key] || 0}
                          </span>
                        )}
                      </button>
                    </Link>
                    <p className={`text-xs font-medium ${
                      key === 'cancelled' ? 'text-red-600' : 'text-(--forest-green)'
                    } text-center leading-tight`}>
                      {statusConfig[key as keyof typeof statusConfig]?.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-4">
          <div className="mb-4 flex items-center gap-2">
            <span className="text-2xl">
              {statusConfig[selectedStatus as keyof typeof statusConfig]?.icon}
            </span>
            <h2 className="text-xl font-bold text-(--forest-green)">
              {statusConfig[selectedStatus as keyof typeof statusConfig]?.label}
            </h2>
          </div>

          <Suspense fallback={<div className="space-y-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-40 bg-gray-200 rounded-lg animate-pulse" />
            ))}
          </div>}>
            <StatusGroupContent statusKey={selectedStatus} initialPage={currentPage} />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
