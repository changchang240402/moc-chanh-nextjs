'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent, CardHeader } from '@/components/ui';
import { Badge } from '@/components/ui/Badge';
import {
  listAddressesAction,
  createAddressAction,
  updateAddressAction,
  deleteAddressAction,
  setDefaultAddressAction,
} from '@/lib/actions/address';
import { getCartWithProductsAction } from '@/lib/actions/cart';
import { createOrderFromCartAction } from '@/lib/actions/order';

interface Address {
  id: string;
  full_name: string;
  phone: string;
  address_line: string;
  ward: string;
  district: string;
  province: string;
  is_default: boolean;
}

interface CartItem {
  id: string;
  product_id: string;
  quantity: number;
  products?: {
    id: string;
    name: string;
    price: number;
    sale_price: number | null;
    images: string[];
  };
}

interface AddressFormData {
  full_name: string;
  phone: string;
  province: string;
  district: string;
  ward: string;
  address_line: string;
  is_default?: boolean;
}

const paymentMethods = [
  { value: 'cod', label: 'Thanh toán khi nhận hàng' },
  { value: 'bank_transfer', label: 'Chuyển khoản ngân hàng' },
  { value: 'credit_card', label: 'Thẻ tín dụng' },
  { value: 'momo', label: 'Ví Momo' },
  { value: 'vnpay', label: 'VNPay' },
];

export default function CheckoutPage() {
  const router = useRouter();
  const [step, setStep] = useState<'address' | 'payment' | 'confirm'>('address');
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string>('');
  const [loadingAddresses, setLoadingAddresses] = useState(true);

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [subtotal, setSubtotal] = useState(0);
  const [loadingCart, setLoadingCart] = useState(true);

  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState<string | null>(null);
  const [addressFormData, setAddressFormData] = useState<AddressFormData>({
    full_name: '',
    phone: '',
    province: '',
    district: '',
    ward: '',
    address_line: '',
  });
  const [addressError, setAddressError] = useState('');
  const [addressSuccess, setAddressSuccess] = useState('');

  const [formData, setFormData] = useState({
    paymentMethod: 'cod',
    note: '',
  });
  const [loading, setLoading] = useState(false);

  const shippingFee = 30000;
  const total = subtotal + shippingFee;

  useEffect(() => {
    const loadData = async () => {
      try {
        const cartResult = await getCartWithProductsAction();
        if (cartResult.success && cartResult.data) {
          setCartItems(cartResult.data.items);
          setSubtotal(cartResult.data.subtotal);
        }

        const addressResult = await listAddressesAction();
        if (addressResult.success && addressResult.data) {
          setAddresses(addressResult.data);
          const defaultAddr = addressResult.data.find((a: Address) => a.is_default);
          if (defaultAddr) setSelectedAddressId(defaultAddr.id);
        }
      } catch (err) {
        console.error('Error loading data:', err);
      } finally {
        setLoadingAddresses(false);
        setLoadingCart(false);
      }
    };

    loadData();
  }, []);

  const handleAddressFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setAddressFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddressSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddressError('');
    setAddressSuccess('');

    try {
      if (addresses.length >= 5 && !editingAddressId) {
        setAddressError('Bạn chỉ có thể lưu tối đa 5 địa chỉ');
        return;
      }

      if (editingAddressId) {
        const result = await updateAddressAction(editingAddressId, addressFormData);
        if (result.success) {
          setAddressSuccess('Cập nhật địa chỉ thành công!');
          setAddresses((prev) =>
            prev.map((a) => (a.id === editingAddressId ? { ...a, ...addressFormData } : a))
          );
          setShowAddressForm(false);
          setEditingAddressId(null);
          setAddressFormData({ full_name: '', phone: '', province: '', district: '', ward: '', address_line: '' });
        } else {
          setAddressError(result.error || 'Cập nhật địa chỉ thất bại');
        }
      } else {
        const result = await createAddressAction({ ...addressFormData, is_default: false });
        if (result.success && result.data) {
          setAddressSuccess('Thêm địa chỉ thành công!');
          setAddresses((prev) => [...prev, result.data]);
          setShowAddressForm(false);
          setAddressFormData({ full_name: '', phone: '', province: '', district: '', ward: '', address_line: '' });
        } else {
          setAddressError(result.error || 'Thêm địa chỉ thất bại');
        }
      }
    } catch {
      setAddressError('Có lỗi xảy ra');
    }
  };

  const handleNext = () => {
    if (step === 'address' && !selectedAddressId) {
      alert('Vui lòng chọn địa chỉ giao hàng');
      return;
    }
    if (step === 'address') setStep('payment');
    else if (step === 'payment') setStep('confirm');
  };

  const handleSubmitOrder = async () => {
    setLoading(true);
    try {
      const result = await createOrderFromCartAction({
        addressId: selectedAddressId,
        paymentMethod: formData.paymentMethod as 'cod' | 'bank_transfer' | 'credit_card' | 'momo' | 'vnpay',
        note: formData.note,
        shippingFee: shippingFee,
      });

      if (result.success) {
        router.push('/orders');
      } else {
        alert('Lỗi: ' + (result.error || 'Không thể tạo đơn hàng'));
      }
    } catch (err) {
      console.error('Error creating order:', err);
      alert('Có lỗi xảy ra khi tạo đơn hàng');
    } finally {
      setLoading(false);
    }
  };

  if (loadingAddresses || loadingCart) {
    return (
      <div className="min-h-screen bg-[linear-gradient(135deg,#FAF7F2_0%,#EEF2E8_55%,#F5F0E8_100%)]">
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="text-center py-16">
            <p className="text-lg text-(--sage-green)">Đang tải thông tin...</p>
          </div>
        </section>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[linear-gradient(135deg,#FAF7F2_0%,#EEF2E8_55%,#F5F0E8_100%)]">
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="text-center py-16">
            <p className="text-lg text-(--sage-green) mb-6">Giỏ hàng của bạn trống</p>
            <Link href="/products">
              <Button>← Tiếp tục mua sắm</Button>
            </Link>
          </div>
        </section>
      </div>
    );
  }

  const selectedAddress = addresses.find((a) => a.id === selectedAddressId);

  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,#FAF7F2_0%,#EEF2E8_55%,#F5F0E8_100%)]">
      {/* Header Section */}
      <section className="border-b border-(--line-moss) bg-(--cream-white) py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-(--forest-green) font-general-sans mb-2">
              Thanh Toán Đơn Hàng
            </h1>
            <p className="text-(--sage-green)">Hoàn tất thông tin giao hàng và thanh toán</p>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-between gap-4">
            {['Địa Chỉ', 'Thanh Toán', 'Xác Nhận'].map((label, idx) => {
              const steps = ['address', 'payment', 'confirm'];
              const currentStepIdx = steps.indexOf(step);
              return (
                <div key={idx} className="flex items-center gap-2 flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                      idx < currentStepIdx
                        ? 'bg-(--forest-green) text-white'
                        : idx === currentStepIdx
                          ? 'bg-(--forest-green) text-white scale-110'
                          : 'bg-(--sage-green)/20 text-(--forest-green)'
                    }`}
                  >
                    {idx + 1}
                  </div>
                  <p className={`text-sm font-medium ${idx <= currentStepIdx ? 'text-(--forest-green)' : 'text-(--sage-green)'}`}>
                    {label}
                  </p>
                  {idx < 2 && <div className={`flex-1 h-1 ${idx < currentStepIdx ? 'bg-(--forest-green)' : 'bg-(--line-moss)'}`} />}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left Column - Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Address Step */}
            <Card className="border border-(--line-moss)">
              <CardHeader className="border-b border-(--line-moss)">
                <h2 className="text-2xl font-bold text-(--forest-green)">1. Địa Chỉ Giao Hàng</h2>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-3 mb-6">
                  {addresses.length > 0 ? (
                    addresses.map((address) => (
                      <div
                        key={address.id}
                        onClick={() => setSelectedAddressId(address.id)}
                        className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          selectedAddressId === address.id
                            ? 'border-(--forest-green) bg-(--cream-white)'
                            : 'border-(--line-moss) hover:border-(--sage-green)'
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <p className="font-bold text-(--forest-green)">
                              {address.full_name}
                              {address.is_default && (
                                <Badge variant="success" className="ml-2 text-xs">
                                  Mặc định
                                </Badge>
                              )}
                            </p>
                            <p className="text-sm text-(--sage-green) mt-1">
                              {address.address_line}, {address.ward}
                            </p>
                            <p className="text-sm text-(--sage-green)">
                              {address.district}, {address.province}
                            </p>
                            <p className="text-sm text-(--forest-green) font-mono mt-2">☎️ {address.phone}</p>
                          </div>
                          <div className="flex gap-3 ml-4">
                            {!address.is_default ? (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setDefaultAddressAction(address.id);
                                  setAddresses((prev) =>
                                    prev.map((a) => ({
                                      ...a,
                                      is_default: a.id === address.id,
                                    }))
                                  );
                                }}
                                className="text-lg text-(--sage-green) hover:text-(--forest-green) transition-colors"
                                title="Đặt làm mặc định"
                              >
                                ☆
                              </button>
                            ) : (
                              <span className="text-lg text-(--forest-green)" title="Địa chỉ mặc định">
                                ★
                              </span>
                            )}
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setEditingAddressId(address.id);
                                setAddressFormData({
                                  full_name: address.full_name,
                                  phone: address.phone,
                                  province: address.province,
                                  district: address.district,
                                  ward: address.ward,
                                  address_line: address.address_line,
                                });
                                setShowAddressForm(true);
                              }}
                              className="text-lg text-(--sage-green) hover:text-(--forest-green) transition-colors"
                              title="Sửa"
                            >
                              ✎
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                deleteAddressAction(address.id);
                                setAddresses((prev) => prev.filter((a) => a.id !== address.id));
                              }}
                              className="text-lg text-red-600 hover:text-red-700 transition-colors"
                              title="Xóa"
                            >
                              ✕
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-(--sage-green) text-center py-4">Chưa có địa chỉ nào</p>
                  )}
                </div>

                {showAddressForm && (
                  <div className="space-y-4 border-t border-(--line-moss) pt-6">
                    <p className="font-semibold text-(--forest-green)">
                      {editingAddressId ? 'Sửa địa chỉ' : 'Thêm địa chỉ mới'}
                    </p>
                    <form onSubmit={handleAddressSubmit} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <Input
                          type="text"
                          name="full_name"
                          placeholder="Họ và tên"
                          value={addressFormData.full_name}
                          onChange={handleAddressFormChange}
                          required
                        />
                        <Input
                          type="tel"
                          name="phone"
                          placeholder="Số điện thoại"
                          value={addressFormData.phone}
                          onChange={handleAddressFormChange}
                          required
                        />
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <Input
                          type="text"
                          name="province"
                          placeholder="Tỉnh/Thành phố"
                          value={addressFormData.province}
                          onChange={handleAddressFormChange}
                          required
                        />
                        <Input
                          type="text"
                          name="district"
                          placeholder="Quận/Huyện"
                          value={addressFormData.district}
                          onChange={handleAddressFormChange}
                          required
                        />
                        <Input
                          type="text"
                          name="ward"
                          placeholder="Phường/Xã"
                          value={addressFormData.ward}
                          onChange={handleAddressFormChange}
                          required
                        />
                      </div>
                      <Input
                        type="text"
                        name="address_line"
                        placeholder="Địa chỉ chi tiết (số nhà, đường...)"
                        value={addressFormData.address_line}
                        onChange={handleAddressFormChange}
                        required
                      />
                      {addressError && <p className="text-red-600 text-sm">{addressError}</p>}
                      {addressSuccess && <p className="text-green-600 text-sm">{addressSuccess}</p>}
                      <div className="flex gap-2">
                        <Button type="submit" size="sm">
                          {editingAddressId ? 'Cập nhật' : 'Thêm mới'}
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setShowAddressForm(false);
                            setEditingAddressId(null);
                            setAddressFormData({
                              full_name: '',
                              phone: '',
                              province: '',
                              district: '',
                              ward: '',
                              address_line: '',
                            });
                          }}
                        >
                          Hủy
                        </Button>
                      </div>
                    </form>
                  </div>
                )}

                {!showAddressForm && addresses.length < 5 && (
                  <Button variant="outline" size="sm" onClick={() => setShowAddressForm(true)}>
                    + Thêm địa chỉ mới
                  </Button>
                )}
                {addresses.length >= 5 && !showAddressForm && (
                  <p className="text-xs text-orange-600 mt-2">Bạn đã đạt giới hạn 5 địa chỉ. Xóa một địa chỉ để thêm mới.</p>
                )}
              </CardContent>
            </Card>

            {/* Payment Step */}
            {(step === 'payment' || step === 'confirm') && (
              <Card className="border border-(--line-moss)">
                <CardHeader className="border-b border-(--line-moss)">
                  <h2 className="text-2xl font-bold text-(--forest-green)">2. Hình Thức Thanh Toán</h2>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-3">
                    {paymentMethods.map((method) => (
                      <div
                        key={method.value}
                        onClick={() => setFormData((prev) => ({ ...prev, paymentMethod: method.value }))}
                        className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          formData.paymentMethod === method.value
                            ? 'border-(--forest-green) bg-(--cream-white)'
                            : 'border-(--line-moss) hover:border-(--sage-green)'
                        }`}
                      >
                        <p className="font-medium text-(--forest-green)">{method.label}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6">
                    <label className="block text-(--forest-green) font-medium mb-2">Ghi chú đơn hàng (tùy chọn)</label>
                    <textarea
                      value={formData.note}
                      onChange={(e) => setFormData((prev) => ({ ...prev, note: e.target.value }))}
                      placeholder="Nhập ghi chú thêm cho đơn hàng..."
                      className="w-full p-3 border border-(--line-moss) rounded-lg text-(--forest-green) placeholder-text-(--sage-green) focus:border-(--forest-green) focus:outline-none"
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Confirm Step */}
            {step === 'confirm' && (
              <Card className="border border-(--line-moss)">
                <CardHeader className="border-b border-(--line-moss)">
                  <h2 className="text-2xl font-bold text-(--forest-green)">3. Xác Nhận Đơn Hàng</h2>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {selectedAddress && (
                      <div>
                        <p className="text-sm text-(--sage-green) font-medium">Giao đến:</p>
                        <p className="font-medium text-(--forest-green)">{selectedAddress.full_name}</p>
                        <p className="text-sm text-(--sage-green)">
                          {selectedAddress.address_line}, {selectedAddress.ward}, {selectedAddress.district}, {selectedAddress.province}
                        </p>
                      </div>
                    )}
                    <div>
                      <p className="text-sm text-(--sage-green) font-medium">Hình thức thanh toán:</p>
                      <p className="font-medium text-(--forest-green)">
                        {paymentMethods.find((m) => m.value === formData.paymentMethod)?.label}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-4">
              {step !== 'address' && (
                <Button variant="outline" onClick={() => setStep(step === 'confirm' ? 'payment' : 'address')}>
                  ← Quay lại
                </Button>
              )}
              {step !== 'confirm' ? (
                <Button onClick={handleNext} className="flex-1">
                  Tiếp tục →
                </Button>
              ) : (
                <Button onClick={handleSubmitOrder} disabled={loading} className="flex-1">
                  {loading ? 'Đang xử lý...' : 'Đặt Hàng'}
                </Button>
              )}
            </div>
          </div>

          {/* Right Column - Summary */}
          <div className="space-y-6">
            {/* Order Summary */}
            <Card className="border border-(--line-moss)">
              <CardHeader className="border-b border-(--line-moss)">
                <h3 className="text-xl font-bold text-(--forest-green)">Tóm Tắt Đơn Hàng</h3>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex justify-between items-start pb-3 border-b border-(--line-moss)">
                      <div className="flex-1">
                        <p className="font-medium text-(--forest-green) line-clamp-2">
                          {item.products?.name || 'Sản phẩm'}
                        </p>
                        <p className="text-sm text-(--sage-green)">x{item.quantity}</p>
                      </div>
                      <p className="font-bold text-(--forest-green) ml-2 whitespace-nowrap">
                        {((item.products?.sale_price || item.products?.price || 0) * item.quantity).toLocaleString('vi-VN')}₫
                      </p>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 border-t border-(--line-moss) pt-4">
                  <div className="flex justify-between">
                    <span className="text-(--sage-green)">Tạm tính</span>
                    <span className="font-medium text-(--forest-green)">{subtotal.toLocaleString('vi-VN')}₫</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-(--sage-green)">Phí vận chuyển</span>
                    <span className="font-medium text-(--forest-green)">{shippingFee.toLocaleString('vi-VN')}₫</span>
                  </div>
                  <div className="flex justify-between pt-3 border-t border-(--line-moss)">
                    <span className="font-bold text-(--forest-green)">Tổng cộng</span>
                    <span className="font-bold text-xl text-(--forest-green)">
                      {total.toLocaleString('vi-VN')}₫
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Help Card */}
            <Card className="border border-(--line-moss) bg-(--cream-white)">
              <CardContent className="p-6">
                <p className="text-sm text-(--sage-green) leading-relaxed">
                  <span className="font-semibold text-(--forest-green)">💡 Mẹo:</span> Kiểm tra kỹ thông tin giao hàng trước khi đặt hàng. Bạn có thể theo dõi đơn hàng trong mục Đơn Hàng Của Tôi.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
