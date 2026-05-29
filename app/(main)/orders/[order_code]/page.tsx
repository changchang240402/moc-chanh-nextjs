import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui';
import { Badge } from '@/components/ui/Badge';
import { getOrderIdByOrderCodeAction, getOrderDetailAction } from '@/lib/actions/order';
import Image from "next/image";

interface OrderItem {
  id: string;
  product_id: string;
  quantity: number;
  unit_price: number;
  total_price: number;
  products?: {
    id: string;
    name: string;
    slug: string;
    images: string[];
    description?: string;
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
  payment_method: string;
  note?: string;
  order_items?: OrderItem[];
  addresses?: {
    street: string;
    ward: string;
    district: string;
    province: string;
    phone: string;
    name: string;
  };
}

const statusConfig = {
  pending: { label: 'Chờ xác nhận', color: 'bg-yellow-100 text-yellow-800', icon: '⏳', description: 'Đơn hàng của bạn đang chờ xác nhận' },
  confirmed: { label: 'Đã xác nhận', color: 'bg-blue-100 text-blue-800', icon: '✓', description: 'Đơn hàng đã được xác nhận' },
  processing: { label: 'Đang xử lý', color: 'bg-purple-100 text-purple-800', icon: '⚙️', description: 'Đơn hàng đang được chuẩn bị' },
  shipped: { label: 'Đang giao', color: 'bg-cyan-100 text-cyan-800', icon: '📦', description: 'Đơn hàng đang trên đường giao đến bạn' },
  delivered: { label: 'Đã giao', color: 'bg-green-100 text-green-800', icon: '✓✓', description: 'Đơn hàng đã giao thành công' },
  cancelled: { label: 'Đã hủy', color: 'bg-red-100 text-red-800', icon: '✕', description: 'Đơn hàng đã bị hủy' },
};

const paymentMethodConfig = {
  cod: 'Thanh toán khi nhận hàng',
  bank_transfer: 'Chuyển khoản ngân hàng',
  credit_card: 'Thẻ tín dụng',
  momo: 'Ví Momo',
  vnpay: 'VNPay',
};

async function fetchOrderDetail(orderCode: string) {
  try {
    // Step 1: Get order ID from order_code
    const idResult = await getOrderIdByOrderCodeAction(orderCode);
    if (!idResult.success || !idResult.data) {
      return { order: null, error: idResult.error || 'Không tìm thấy đơn hàng' };
    }

    // Step 2: Get full order detail with order_items and products
    const detailResult = await getOrderDetailAction(idResult.data.orderId);
    if (!detailResult.success || !detailResult.data) {
      return { order: null, error: detailResult.error || 'Không tìm thấy dữ liệu đơn hàng' };
    }

    return { order: detailResult.data, error: null };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Lỗi tải đơn hàng';
    return { order: null, error: errorMessage };
  }
}

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ order_code: string }>;
}) {
  const { order_code } = await params;
  const { order, error } = await fetchOrderDetail(order_code);

  if (error || !order) {
    return (
      <div className="min-h-screen bg-[linear-gradient(135deg,#FAF7F2_0%,#EEF2E8_55%,#F5F0E8_100%)]">
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <Card className="border-2 border-red-300">
            <CardContent className="py-8 text-center">
              <p className="text-3xl mb-3">⚠️</p>
              <p className="text-red-600 font-medium">{error || 'Không tìm thấy đơn hàng'}</p>
              <Link href="/orders" className="mt-4 inline-block">
                <Button variant="outline">← Quay lại danh sách đơn hàng</Button>
              </Link>
            </CardContent>
          </Card>
        </section>
      </div>
    );
  }

  const statusInfo = statusConfig[order.status as keyof typeof statusConfig];
  const addressData = Array.isArray(order.addresses) ? order.addresses[0] : order.addresses;

  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,#FAF7F2_0%,#EEF2E8_55%,#F5F0E8_100%)]">
      {/* Header Section */}
      <section className="border-b border-(--line-moss) bg-(--cream-white) py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-(--forest-green) font-general-sans">
                  Chi Tiết Đơn Hàng
                </h1>
                <span className="text-2xl">{statusInfo.icon}</span>
              </div>
              <p className="text-(--sage-green)">Mã đơn: {order.order_code || order.id.slice(0, 8).toUpperCase()}</p>
            </div>
            <Link href="/orders">
              <Button variant="outline" size="lg">
                ← Quay lại
              </Button>
            </Link>
          </div>

          {/* Status Card */}
          <Card className={`${statusInfo.color} border-2`}>
            <CardContent className="py-4">
              <div className="flex items-center gap-4">
                <div className="text-4xl">{statusInfo.icon}</div>
                <div>
                  <p className="font-bold text-lg">{statusInfo.label}</p>
                  <p className="text-sm opacity-80">{statusInfo.description}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left Column - Order Items */}
          <div className="lg:col-span-2">
            <Card className="border border-(--line-moss)">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold text-(--forest-green) mb-6">Sản Phẩm Đơn Hàng</h2>

                {order.order_items && order.order_items.length > 0 ? (
                  <div className="space-y-4">
                    {order.order_items.map((item: OrderItem) => {
                      const product = Array.isArray(item.products) ? item.products[0] : item.products;
                      return (
                        <div
                          key={item.id}
                          className="flex gap-4 pb-4 border-b border-(--line-moss) last:border-b-0 last:pb-0"
                        >
                          {/* Product Image */}
                          <div className="h-24 w-24 shrink-0 rounded-lg bg-(--sage-green)/10 overflow-hidden border border-(--line-moss)">
                            {product?.images && product.images.length > 0 ? (
                              <Image
                                src={product.images[0]}
                                alt={product?.name || 'Product'}
                                className="h-full w-full object-cover"
                                width={96}
                                height={96}
                              />
                            ) : (
                              <div className="h-full w-full flex items-center justify-center text-(--sage-green)">
                                📦
                              </div>
                            )}
                          </div>

                          {/* Product Info */}
                          <div className="flex-1">
                            <Link href={`/products/${product?.slug}`}>
                              <p className="font-bold text-lg text-(--forest-green) hover:text-(--sage-green) transition-colors cursor-pointer">
                                {product?.name || 'Sản phẩm'}
                              </p>
                            </Link>
                            {product?.description && (
                              <p className="text-sm text-(--sage-green) line-clamp-2 mt-1">
                                {product.description}
                              </p>
                            )}
                            <div className="mt-3 flex items-center gap-4">
                              <span className="text-sm text-(--sage-green)">
                                Số lượng: <span className="font-bold text-(--forest-green)">{item.quantity}</span>
                              </span>
                              <span className="text-sm text-(--sage-green)">
                                Đơn giá: <span className="font-bold text-(--forest-green)">{item.unit_price.toLocaleString('vi-VN')}₫</span>
                              </span>
                            </div>
                          </div>

                          {/* Item Total */}
                          <div className="text-right flex flex-col justify-center">
                            <p className="text-lg font-bold text-(--forest-green)">
                              {item.total_price.toLocaleString('vi-VN')}₫
                            </p>
                            <p className="text-xs text-(--sage-green)">tổng cộng</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-3xl mb-3">📭</p>
                    <p className="text-(--sage-green)">Không có sản phẩm trong đơn hàng này</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Order Summary */}
            <Card className="border border-(--line-moss) mt-8">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold text-(--forest-green) mb-6">Chi Tiết Thanh Toán</h2>

                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b border-(--line-moss)">
                    <span className="text-(--sage-green)">Tạm tính</span>
                    <span className="font-medium text-(--forest-green)">
                      {order.subtotal.toLocaleString('vi-VN')}₫
                    </span>
                  </div>

                  <div className="flex justify-between items-center pb-4 border-b border-(--line-moss)">
                    <span className="text-(--sage-green)">Phí vận chuyển</span>
                    <span className="font-medium text-(--forest-green)">
                      {order.shipping_fee.toLocaleString('vi-VN')}₫
                    </span>
                  </div>

                  {order.discount > 0 && (
                    <div className="flex justify-between items-center pb-4 border-b border-(--line-moss)">
                      <span className="text-(--sage-green)">Giảm giá</span>
                      <span className="font-medium text-green-600">
                        -{order.discount.toLocaleString('vi-VN')}₫
                      </span>
                    </div>
                  )}

                  <div className="flex justify-between items-center pt-4 bg-(--cream-white) p-4 rounded-lg">
                    <span className="font-bold text-lg text-(--forest-green)">Tổng tiền</span>
                    <span className="font-bold text-2xl text-(--forest-green)">
                      {order.total.toLocaleString('vi-VN')}₫
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Order & Payment Info */}
          <div className="space-y-6">
            {/* Order Info */}
            <Card className="border border-(--line-moss)">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-(--forest-green) mb-4">Thông Tin Đơn Hàng</h3>

                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-(--sage-green) font-medium">Mã đơn hàng</p>
                    <p className="font-mono font-bold text-(--forest-green)">
                      {order.order_code || order.id.slice(0, 12).toUpperCase()}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-(--sage-green) font-medium">Ngày đặt</p>
                    <p className="text-(--forest-green) font-medium">
                      {new Date(order.created_at).toLocaleDateString('vi-VN', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-(--sage-green) font-medium">Trạng thái</p>
                    <Badge
                      variant={
                        order.status === 'delivered'
                          ? 'success'
                          : order.status === 'cancelled'
                            ? 'error'
                            : order.status === 'pending'
                              ? 'warning'
                              : 'info'
                      }
                      className="mt-2"
                    >
                      {statusInfo.label}
                    </Badge>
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
                      className="mt-2"
                    >
                      {order.payment_status === 'paid'
                        ? 'Đã thanh toán'
                        : order.payment_status === 'pending'
                          ? 'Chưa thanh toán'
                          : 'Hoàn tiền'}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card className="border border-(--line-moss)">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-(--forest-green) mb-4">Hình Thức Thanh Toán</h3>

                <div className="p-4 bg-(--cream-white) rounded-lg border border-(--line-moss)">
                  <p className="text-(--forest-green) font-medium">
                    {paymentMethodConfig[order.payment_method as keyof typeof paymentMethodConfig] || order.payment_method}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Delivery Address */}
            {addressData && (
              <Card className="border border-(--line-moss)">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-(--forest-green) mb-4">Địa Chỉ Giao Hàng</h3>

                  <div className="space-y-2 text-sm">
                    <p className="font-medium text-(--forest-green)">
                      {addressData.full_name}
                    </p>
                    <p className="text-(--sage-green)">
                      {addressData.address_line}, {addressData.ward}
                    </p>
                    <p className="text-(--sage-green)">
                      {addressData.district}, {addressData.province}
                    </p>
                    <p className="font-mono text-(--forest-green) mt-3">
                      ☎️ {addressData.phone}
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Order Note */}
            {order.note && (
              <Card className="border border-(--line-moss)">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-(--forest-green) mb-4">Ghi Chú Đơn Hàng</h3>

                  <p className="text-(--sage-green) text-sm italic">
                    &ldquo;{order.note}&rdquo;
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Action Buttons */}
            <div className="space-y-3">
              <Link href="/orders" className="block w-full">
                <Button variant="outline" className="w-full">
                  ← Quay lại danh sách
                </Button>
              </Link>
              <Link href="/products" className="block w-full">
                <Button className="w-full">
                  Tiếp tục mua sắm
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
