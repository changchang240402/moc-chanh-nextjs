'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent, CardHeader } from '@/components/ui';
import { Badge } from '@/components/ui/Badge';
import Link from 'next/link';
import { getCurrentUserAction, updateProfileAction } from '@/lib/actions/user';
import Image from 'next/image';

interface UserProfile {
  id: string;
  fullName: string | null;
  email: string;
  phone: string | null;
  avatarUrl: string | null;
  role: number;
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile>({
    id: '',
    fullName: '',
    email: '',
    phone: '',
    avatarUrl: '',
    role: 0,
  });

  const [isEditing, setIsEditing] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState<string>('');
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [profileError, setProfileError] = useState('');

  useEffect(() => {
    const loadProfile = async () => {
      setIsLoadingProfile(true);
      setProfileError('');
      try {
        const result = await getCurrentUserAction();
        if (result.success && result.data) {
          setProfile({
            id: result.data.id,
            fullName: result.data.fullName || '',
            email: result.data.email,
            phone: result.data.phone || '',
            avatarUrl: result.data.avatarUrl || '',
            role: result.data.role,
          });
        } else {
          setProfileError(result.error || 'Không tải được thông tin profile');
        }
      } catch (err) {
        setProfileError(err instanceof Error ? err.message : 'Lỗi khi tải profile');
      } finally {
        setIsLoadingProfile(false);
      }
    };
    loadProfile();
  }, []);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      compressImage(file, (compressedBase64) => {
        setAvatarPreview(compressedBase64);
      });
    }
  };

  const compressImage = (file: File, callback: (compressedBase64: string) => void) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new window.Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        const maxDim = 800;
        if (width > maxDim || height > maxDim) {
          const ratio = width / height;
          if (ratio > 1) {
            width = maxDim;
            height = maxDim / ratio;
          } else {
            height = maxDim;
            width = maxDim * ratio;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const compressedBase64 = canvas.toDataURL('image/jpeg', 0.8);
          callback(compressedBase64);
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = async () => {
    setIsSavingProfile(true);
    try {
      const result = await updateProfileAction({
        fullName: profile.fullName || undefined,
        phone: profile.phone || undefined,
        avatarUrl: avatarPreview || profile.avatarUrl || undefined,
      });

      if (result.success && result.data) {
        setProfile({
          id: result.data.id,
          fullName: result.data.fullName || '',
          email: result.data.email,
          phone: result.data.phone || '',
          avatarUrl: result.data.avatarUrl || '',
          role: result.data.role,
        });
        setAvatarPreview('');
        setIsEditing(false);
      } else {
        throw new Error(result.error || 'Lỗi cập nhật profile');
      }
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Lỗi khi lưu profile');
    } finally {
      setIsSavingProfile(false);
    }
  };

  if (isLoadingProfile) {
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

  if (profileError) {
    return (
      <div className="min-h-screen bg-[linear-gradient(135deg,#FAF7F2_0%,#EEF2E8_55%,#F5F0E8_100%)]">
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="p-6 rounded-lg bg-red-50 border border-red-200 text-red-700">
            <h2 className="font-semibold mb-2">Lỗi tải thông tin</h2>
            <p>{profileError}</p>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,#FAF7F2_0%,#EEF2E8_55%,#F5F0E8_100%)]">
      {/* Header Section */}
      <section className="border-b border-(--line-moss) bg-(--cream-white) py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-(--forest-green) font-general-sans mb-2">
            Thông Tin Tài Khoản
          </h1>
          <p className="text-(--sage-green)">Quản lý thông tin cá nhân của bạn</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left Sidebar */}
          <div className="lg:col-span-1">
            <Card className="border border-(--line-moss) sticky top-20">
              <CardContent className="p-6 text-center">
                {/* Avatar */}
                <div className="relative w-32 h-32 mx-auto mb-6">
                  {avatarPreview ? (
                    <Image
                      src={avatarPreview}
                      alt="Avatar preview"
                      fill
                      className="rounded-full object-cover border-4 border-(--sage-green)"
                    />
                  ) : profile.avatarUrl ? (
                    <Image
                      src={profile.avatarUrl}
                      alt="User avatar"
                      fill
                      className="rounded-full object-cover border-4 border-(--sage-green)"
                    />
                  ) : (
                    <div className="w-32 h-32 rounded-full bg-linear-to-br from-(--sage-green)/20 to-(--line-moss)/20 flex items-center justify-center text-6xl border-4 border-(--sage-green)">
                      👤
                    </div>
                  )}
                </div>

                {/* Change Avatar */}
                {profile.role === 0 && isEditing && (
                  <label className="block mb-6">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarChange}
                      className="hidden"
                    />
                    <span className="text-sm px-4 py-2 border border-(--line-moss) rounded-lg text-(--sage-green) hover:text-(--forest-green) cursor-pointer inline-block transition-colors">
                      📷 Đổi ảnh đại diện
                    </span>
                  </label>
                )}

                <h3 className="font-bold text-xl text-(--forest-green) mb-1">{profile.fullName || 'Chưa cập nhật'}</h3>
                <p className="text-sm text-(--sage-green) mb-6 break-all">{profile.email}</p>

                {profile.role === 0 && (
                  <Link href="/orders" className="block">
                    <Button className="w-full mb-3">Đơn Hàng Của Tôi</Button>
                  </Link>
                )}

                {profile.role > 0 && (
                  <Badge className="block w-fit mx-auto mb-3" style={{ backgroundColor: 'var(--forest-green)', color: 'white' }}>
                    {profile.role === 1 ? '👔 Nhân viên' : '👨‍💼 Quản trị viên'}
                  </Badge>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Profile Information Card */}
            <Card className="border border-(--line-moss)">
              <CardHeader className="border-b border-(--line-moss) flex items-center justify-between">
                <h2 className="text-2xl font-bold text-(--forest-green)">Thông Tin Cá Nhân</h2>
                {profile.role === 0 && (
                  <Button
                    size="sm"
                    onClick={() => {
                      if (isEditing) {
                        handleSaveProfile();
                      } else {
                        setIsEditing(true);
                      }
                    }}
                    disabled={isSavingProfile}
                  >
                    {isEditing ? (isSavingProfile ? '⏳ Lưu...' : '✓ Lưu') : '✎ Chỉnh Sửa'}
                  </Button>
                )}
              </CardHeader>
              <CardContent className="p-6 space-y-5">
                <div>
                  <label className="block text-(--forest-green) font-medium mb-2">Họ và Tên</label>
                  <Input
                    type="text"
                    value={profile.fullName || ''}
                    onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                    disabled={!isEditing}
                    placeholder="Nhập họ và tên"
                    className="border border-(--line-moss)"
                  />
                </div>

                <div>
                  <label className="block text-(--forest-green) font-medium mb-2">Email</label>
                  <Input
                    type="email"
                    value={profile.email}
                    disabled={true}
                    className="border border-(--line-moss) bg-(--cream-white) opacity-60"
                  />
                  <p className="text-xs text-(--sage-green) mt-1">Email không thể thay đổi</p>
                </div>

                <div>
                  <label className="block text-(--forest-green) font-medium mb-2">Số Điện Thoại</label>
                  <Input
                    type="tel"
                    value={profile.phone || ''}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    disabled={!isEditing}
                    placeholder="Nhập số điện thoại"
                    className="border border-(--line-moss)"
                  />
                </div>

                {isEditing && (
                  <div className="flex gap-3 pt-4 border-t border-(--line-moss)">
                    <Button
                      onClick={handleSaveProfile}
                      disabled={isSavingProfile}
                      className="flex-1"
                    >
                      {isSavingProfile ? 'Đang lưu...' : 'Lưu Thay Đổi'}
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setIsEditing(false);
                        setAvatarPreview('');
                      }}
                      className="flex-1"
                    >
                      Hủy
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Role Information Card (for staff/admin) */}
            {profile.role > 0 && (
              <Card className="border border-(--line-moss) bg-(--cream-white)">
                <CardHeader className="border-b border-(--line-moss)">
                  <h2 className="text-2xl font-bold text-(--forest-green)">Thông Tin Vai Trò</h2>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b border-(--line-moss)">
                    <span className="text-(--sage-green) font-medium">Vai Trò:</span>
                    <span className="text-(--forest-green) font-bold">
                      {profile.role === 1 ? '👔 Nhân viên bán hàng' : '👨‍💼 Quản trị viên hệ thống'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-(--sage-green) font-medium">Trạng Thái:</span>
                    <Badge style={{ backgroundColor: 'var(--forest-green)', color: 'white' }}>
                      🟢 Hoạt động
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Help/Info Card */}
            <Card className="border border-(--line-moss) bg-linear-to-r from-(--cream-white) to-(--line-moss)/10">
              <CardContent className="p-6">
                <p className="text-(--sage-green) leading-relaxed">
                  <span className="font-semibold text-(--forest-green)">💡 Mẹo:</span> Cập nhật thông tin cá nhân của bạn để nhận hỗ trợ tốt hơn. Số điện thoại sẽ được sử dụng cho liên hệ khi cần thiết.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
