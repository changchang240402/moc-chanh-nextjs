'use client'

import { useState, useEffect } from "react";
import "../../themes/botanical.css";

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  joinDate: string;
}

// Mock client-side users data
const clientMockUsers: User[] = [
  { id: 101, name: "Dương Văn G", email: "duong@example.com", role: "User", joinDate: "2024-05-01" },
  { id: 102, name: "Bùi Thị H", email: "buih@example.com", role: "User", joinDate: "2024-05-05" },
  { id: 103, name: "Trương Văn I", email: "truong@example.com", role: "Moderator", joinDate: "2024-05-08" },
  { id: 104, name: "Đinh Thị J", email: "dinh@example.com", role: "User", joinDate: "2024-05-12" },
  { id: 105, name: "Tạ Văn K", email: "tak@example.com", role: "User", joinDate: "2024-05-15" },
  { id: 106, name: "Võ Thị L", email: "vol@example.com", role: "User", joinDate: "2024-05-18" },
];

export function ClientUserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [filterRole, setFilterRole] = useState("all");

  // Simulate client-side data fetching
  useEffect(() => {
    // Simulate network delay
    const timer = setTimeout(() => {
      setUsers(clientMockUsers);
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  // Filter and sort users
  const filteredUsers = users
    .filter(user => {
      const matchesSearch =
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesRole = filterRole === "all" || user.role === filterRole;
      return matchesSearch && matchesRole;
    })
    .sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "date") return new Date(b.joinDate).getTime() - new Date(a.joinDate).getTime();
      if (sortBy === "role") return a.role.localeCompare(b.role);
      return 0;
    });

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Search Input */}
        <div>
          <label className="block text-sm font-semibold text-(--forest-green) mb-2">
            Tìm kiếm
          </label>
          <input
            type="text"
            placeholder="Nhập tên hoặc email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 border border-(--input-border) rounded-xl focus:outline-none focus:ring-2 focus:ring-(--sage-green) transition-all"
          />
        </div>

        {/* Sort Select */}
        <div>
          <label className="block text-sm font-semibold text-(--forest-green) mb-2">
            Sắp xếp theo
          </label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full px-4 py-2 border border-(--input-border) rounded-xl focus:outline-none focus:ring-2 focus:ring-(--sage-green) transition-all bg-white"
          >
            <option value="name">Tên (A-Z)</option>
            <option value="date">Ngày tham gia (mới nhất)</option>
            <option value="role">Chức vụ</option>
          </select>
        </div>

        {/* Role Filter */}
        <div>
          <label className="block text-sm font-semibold text-(--forest-green) mb-2">
            Lọc theo vai trò
          </label>
          <select
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
            className="w-full px-4 py-2 border border-(--input-border) rounded-xl focus:outline-none focus:ring-2 focus:ring-(--sage-green) transition-all bg-white"
          >
            <option value="all">Tất cả</option>
            <option value="Admin">Admin</option>
            <option value="Moderator">Moderator</option>
            <option value="User">User</option>
          </select>
        </div>
      </div>

      {/* Loading State */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="inline-block">
              <div className="w-12 h-12 border-4 border-(--input-border) border-t-[#87A878] rounded-full animate-spin"></div>
            </div>
            <p className="mt-4 text-(--sage-green) font-medium">Đang tải dữ liệu...</p>
          </div>
        </div>
      ) : (
        <>
          {/* Results Info */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-(--sage-green) font-medium">
              Hiển thị <span className="font-bold text-(--forest-green)">{filteredUsers.length}</span> trong{" "}
              <span className="font-bold text-(--forest-green)">{users.length}</span> thành viên
            </p>
          </div>

          {/* Users Grid */}
          {filteredUsers.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredUsers.map((user) => (
                <div
                  key={user.id}
                  className="p-6 bg-(--soft-pale-moss) border border-(--input-border) rounded-2xl hover:shadow-lg transition-all hover:-translate-y-1"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-full bg-white border-2 border-(--sage-green) flex items-center justify-center text-xl font-bold text-(--forest-green)">
                      {user.name.charAt(0)}
                    </div>
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                      user.role === "Admin"
                        ? "bg-red-100 text-red-700"
                        : user.role === "Moderator"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-green-100 text-green-700"
                    }`}>
                      {user.role}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-(--forest-green) mb-1">
                    {user.name}
                  </h3>
                  <p className="text-sm text-(--sage-green) mb-4">{user.email}</p>
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <span>📅</span>
                    <span>{new Date(user.joinDate).toLocaleDateString("vi-VN")}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <span className="text-5xl mb-4 inline-block">🔍</span>
              <p className="text-(--sage-green) font-medium">
                Không tìm thấy thành viên nào phù hợp
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
