// export default function AdminDashboardPage() {
//   return (
//     <div className="min-h-screen bg-[--color-bg-secondary]">
//       <div className="container mx-auto px-4 py-12">
//         <h1 className="text-4xl font-bold mb-8 text-[--color-text-primary]">Bảng điều khiển</h1>
        
//         {/* Stats grid */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
//           {[1, 2, 3, 4].map((i) => (
//             <div key={i} className="bg-white p-6 rounded-2xl border border-[--color-border] shadow-sm">
//               <div className="h-8 bg-gray-200 rounded mb-4 animate-pulse"></div>
//               <div className="h-6 bg-gray-200 rounded w-2/3 animate-pulse"></div>
//             </div>
//           ))}
//         </div>
        
//         {/* Content */}
//         <div className="bg-white rounded-2xl border border-[--color-border] shadow-sm p-6">
//           <h2 className="text-2xl font-bold mb-6 text-[--color-text-primary]">Quản lý</h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {['Sản phẩm', 'Danh mục', 'Đơn hàng', 'Người dùng'].map((item) => (
//               <div key={item} className="p-6 border border-[--color-border] rounded-lg hover:bg-[--color-bg-secondary] transition-colors cursor-pointer">
//                 <h3 className="text-xl font-bold text-[--color-action]">{item}</h3>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader } from '@/components/ui';
import { StatCard } from '@/components/admin/StatCard';
import { DataTable } from '@/components/admin/DataTable';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders' | 'users'>('overview');

  const mockOrders = [
    {
      id: 'ORD-001',
      customer: 'Nguyễn Văn A',
      date: '2026-05-18',
      total: '420,000₫',
      status: 'delivered',
    },
    {
      id: 'ORD-002',
      customer: 'Trần Thị B',
      date: '2026-05-17',
      total: '280,000₫',
      status: 'shipping',
    },
  ];

  const mockProducts = [
    {
      id: 'PROD-001',
      name: 'Bột Dinh Dưỡng Cà Chua',
      category: 'Powder',
      price: '120,000₫',
      stock: 50,
      status: 'active',
    },
    {
      id: 'PROD-002',
      name: 'Hạt Quinoa Hữu Cơ',
      category: 'Seeds',
      price: '180,000₫',
      stock: 30,
      status: 'active',
    },
  ];

  return (
    <div className="min-h-screen bg-bg-secondary">
      {/* Header */}
      <div className="bg-white border-b border-border p-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-action font-general-sans">Bảng Điều Khiển</h1>
          <p className="text-text-muted">Quản lý cửa hàng của bạn</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                label="Tổng đơn hàng"
                value={128}
                change={12}
                icon="📦"
              />
              <StatCard
                label="Doanh thu tháng này"
                value="42.5M"
                change={8}
                icon="💰"
              />
              <StatCard
                label="Sản phẩm"
                value={45}
                change={-3}
                icon="🛍️"
              />
              <StatCard
                label="Khách hàng"
                value={324}
                change={15}
                icon="👥"
              />
            </div>

            {/* Charts and Tables */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Orders */}
              <Card>
                <CardHeader className="border-b border-border">
                  <h3 className="font-semibold">Đơn hàng gần đây</h3>
                </CardHeader>
                <CardContent className="p-6">
                  <DataTable
                    columns={[
                      { key: 'id', label: 'ID', width: '20%' },
                      { key: 'customer', label: 'Khách hàng' },
                      {
                        key: 'status',
                        label: 'Trạng thái',
                        render: (value: unknown) => {
                          const status = value as string;
                          return (
                            <span
                              className={`px-2 py-1 rounded text-xs font-semibold ${
                                status === 'delivered'
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-blue-100 text-blue-800'
                              }`}
                            >
                              {status === 'delivered' ? 'Đã giao' : 'Đang giao'}
                            </span>
                          );
                        },
                      },
                    ]}
                    data={mockOrders}
                  />
                </CardContent>
              </Card>

              {/* Product Stats */}
              <Card>
                <CardHeader className="border-b border-border">
                  <h3 className="font-semibold">Sản phẩm bán chạy</h3>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {[
                      { name: 'Bột Dinh Dưỡng', sales: 156 },
                      { name: 'Hạt Quinoa', sales: 128 },
                      { name: 'Trà Thảo Mộc', sales: 94 },
                    ].map((product, i) => (
                      <div key={i} className="flex items-center justify-between">
                        <span className="text-sm text-text-primary">{product.name}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-32 h-2 bg-bg-primary rounded-full overflow-hidden">
                            <div
                              className="h-full bg-action"
                              style={{ width: `${(product.sales / 156) * 100}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium text-text-muted w-10">
                            {product.sales}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-text-primary">Quản lý sản phẩm</h2>
              <Button variant="primary">+ Thêm sản phẩm</Button>
            </div>
            <DataTable
              columns={[
                { key: 'id', label: 'ID', width: '15%' },
                { key: 'name', label: 'Tên sản phẩm' },
                { key: 'category', label: 'Danh mục' },
                { key: 'price', label: 'Giá' },
                { key: 'stock', label: 'Kho' },
                {
                  key: 'status',
                  label: 'Trạng thái',
                  render: (value: unknown) => {
                    const status = value as string;
                    return (
                      <span className="px-2 py-1 rounded text-xs font-semibold bg-green-100 text-green-800">
                        {status === 'active' ? 'Hoạt động' : 'Ẩn'}
                      </span>
                    );
                  },
                },
              ]}
              data={mockProducts}
            />
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-text-primary">Quản lý đơn hàng</h2>
            <DataTable
              columns={[
                { key: 'id', label: 'ID' },
                { key: 'customer', label: 'Khách hàng' },
                { key: 'date', label: 'Ngày đặt' },
                { key: 'total', label: 'Tổng tiền' },
                {
                  key: 'status',
                  label: 'Trạng thái',
                  render: (value: unknown) => {
                    const status = value as string;
                    return (
                      <span
                        className={`px-2 py-1 rounded text-xs font-semibold ${
                          status === 'delivered'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {status === 'delivered' ? 'Đã giao' : 'Đang giao'}
                      </span>
                    );
                  },
                },
              ]}
              data={mockOrders}
            />
          </div>
        )}

        {/* Navigation */}
        <div className="flex gap-2 mt-8 flex-wrap">
          {['overview', 'products', 'orders', 'users'].map((tab) => (
            <Button
              key={tab}
              variant={activeTab === tab ? 'primary' : 'secondary'}
              onClick={() => setActiveTab(tab as 'overview' | 'products' | 'orders' | 'users')}
            >
              {tab === 'overview'
                ? 'Tổng quan'
                : tab === 'products'
                  ? 'Sản phẩm'
                  : tab === 'orders'
                    ? 'Đơn hàng'
                    : 'Người dùng'}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}

