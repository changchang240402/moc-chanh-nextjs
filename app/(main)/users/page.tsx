// Server Component - Fetches data on the server side
import "../../themes/botanical.css";
import { ClientUserList } from "../components/ClientUserList";

// Mock data
const mockUsers = [
  { id: 1, name: "Nguyễn Văn A", email: "nguyena@example.com", role: "Admin", joinDate: "2024-01-15" },
  { id: 2, name: "Trần Thị B", email: "tranb@example.com", role: "User", joinDate: "2024-02-20" },
  { id: 3, name: "Lê Văn C", email: "levanc@example.com", role: "Moderator", joinDate: "2024-03-10" },
  { id: 4, name: "Phạm Thị D", email: "phamd@example.com", role: "User", joinDate: "2024-04-05" },
  { id: 5, name: "Hoàng Văn E", email: "hoange@example.com", role: "User", joinDate: "2024-04-12" },
  { id: 6, name: "Vũ Thị F", email: "vuf@example.com", role: "User", joinDate: "2024-04-18" },
];

// Simulate server-side data fetching
async function getServerUsers() {
  // In a real app, you would fetch from a database here
  // await delay(1000); // Simulate network delay
  return mockUsers;
}

export default async function UsersPage() {
  const serverUsers = await getServerUsers();

  return (
    <div className="min-h-screen bg-(--milk-white)">
      {/* Header */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold text-(--forest-green) mb-4">
            Thành viên cộng đồng
          </h1>
          <p className="text-lg text-(--sage-green)">
            Khám phá những người đam mê thiên nhiên và lối sống bền vững như bạn.
          </p>
        </div>
      </section>

      {/* Tabs Navigation */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8 border-b border-(--input-border) flex gap-8">
            <div className="pb-4 border-b-2 border-(--forest-green)">
              <h2 className="font-bold text-(--forest-green) cursor-pointer">
                Dữ liệu từ Server (SSR)
              </h2>
            </div>
          </div>

          {/* Server-rendered users */}
          <div className="mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {serverUsers.map((user) => (
                <div
                  key={user.id}
                  className="p-6 bg-white border border-(--input-border) rounded-2xl hover:shadow-lg transition-all hover:-translate-y-1"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-full bg-(--soft-pale-moss) flex items-center justify-center text-xl font-bold text-(--forest-green)">
                      {user.name.charAt(0)}
                    </div>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-(--soft-pale-moss) text-(--forest-green)">
                      {user.role}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-(--forest-green) mb-1">
                    {user.name}
                  </h3>
                  <p className="text-sm text-(--sage-green) mb-4">{user.email}</p>
                  <p className="text-xs text-gray-400">
                    Tham gia: {new Date(user.joinDate).toLocaleDateString("vi-VN")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Client Component Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-white border-y border-(--input-border)">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-(--forest-green) mb-4">
            Dữ liệu từ Client (CSR)
          </h2>
          <p className="text-(--sage-green) mb-12">
            Danh sách người dùng được tải trực tiếp từ client side với khả năng tương tác.
          </p>
          <ClientUserList />
        </div>
      </section>

      {/* Stats Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-(--forest-green) mb-12 text-center">
            Thống kê cộng đồng
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { label: "Tổng thành viên", value: serverUsers.length, icon: "👥" },
              { label: "Admin", value: serverUsers.filter(u => u.role === "Admin").length, icon: "👨‍⚙️" },
              { label: "Moderator", value: serverUsers.filter(u => u.role === "Moderator").length, icon: "🛡️" },
              { label: "User", value: serverUsers.filter(u => u.role === "User").length, icon: "👤" },
            ].map((stat, idx) => (
              <div key={idx} className="p-6 bg-(--soft-pale-moss) rounded-2xl border border-(--input-border) text-center">
                <div className="text-4xl mb-3">{stat.icon}</div>
                <p className="text-3xl font-bold text-(--forest-green) mb-1">{stat.value}</p>
                <p className="text-(--sage-green) text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
