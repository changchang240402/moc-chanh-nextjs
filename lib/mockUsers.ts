// ============================================================
// Mock Data: Users với OAuth support
// ============================================================

export interface User {
  id: string;
  email: string;
  password_hash?: string;
  full_name: string;
  phone?: string;
  avatar_url?: string;
  role: 'customer' | 'staff' | 'admin';
  is_active: boolean;
  email_verified: boolean;
  facebook_id?: string;
  google_id?: string;
  oauth_provider: 'local' | 'facebook' | 'google';
  last_login_at?: string;
  created_at: string;
}

export const mockUsers: User[] = [
  // Local authentication (email + password)
  {
    id: '1',
    email: 'customer@example.com',
    password_hash: '$2b$10$vI8aWBYW3/NFt7aygQLzKO5q3CQvj8lO6S6xvAucMgbH9MvwfJ5jW', // "password123"
    full_name: 'Nguyễn Văn A',
    phone: '0901234567',
    avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=customer',
    role: 'customer',
    is_active: true,
    email_verified: true,
    oauth_provider: 'local',
    created_at: '2026-01-15T10:30:00Z',
  },
  
  // Facebook OAuth
  {
    id: '2',
    email: 'tranthib@example.com',
    full_name: 'Trần Thị B',
    phone: '0912345678',
    avatar_url: 'https://graph.facebook.com/123456789/picture?type=square',
    role: 'customer',
    is_active: true,
    email_verified: true,
    facebook_id: '123456789',
    oauth_provider: 'facebook',
    last_login_at: '2026-05-18T14:22:00Z',
    created_at: '2026-02-20T09:15:00Z',
  },

  // Google OAuth
  {
    id: '3',
    email: 'levanc@example.com',
    full_name: 'Lê Văn C',
    phone: '0923456789',
    avatar_url: 'https://lh3.googleusercontent.com/a/AGNmyxY_example',
    role: 'customer',
    is_active: true,
    email_verified: true,
    google_id: 'google_id_12345',
    oauth_provider: 'google',
    last_login_at: '2026-05-17T11:45:00Z',
    created_at: '2026-03-10T16:20:00Z',
  },

  // Admin user (local)
  {
    id: '4',
    email: 'admin@mochanh.com',
    password_hash: '$2b$10$vI8aWBYW3/NFt7aygQLzKO5q3CQvj8lO6S6xvAucMgbH9MvwfJ5jW', // "password123"
    full_name: 'Admin Mốc Chanh',
    phone: '0987654321',
    avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
    role: 'admin',
    is_active: true,
    email_verified: true,
    oauth_provider: 'local',
    created_at: '2026-01-01T00:00:00Z',
  },

  // Staff user (Google OAuth)
  {
    id: '5',
    email: 'staff@mochanh.com',
    full_name: 'Nhân viên Mốc Chanh',
    phone: '0911111111',
    avatar_url: 'https://lh3.googleusercontent.com/a/AGNmyxY_staff',
    role: 'staff',
    is_active: true,
    email_verified: true,
    google_id: 'google_id_staff',
    oauth_provider: 'google',
    created_at: '2026-02-01T08:00:00Z',
  },

  // Customer dengan Facebook
  {
    id: '6',
    email: 'hoangmylinh@example.com',
    full_name: 'Hoàng Mỹ Linh',
    phone: '0944444444',
    avatar_url: 'https://graph.facebook.com/987654321/picture?type=square',
    role: 'customer',
    is_active: true,
    email_verified: true,
    facebook_id: '987654321',
    oauth_provider: 'facebook',
    last_login_at: '2026-05-18T09:30:00Z',
    created_at: '2026-04-05T14:45:00Z',
  },
];

// ============================================================
// Mock Data: User Sessions
// ============================================================

export interface UserSession {
  id: string;
  user_id: string;
  token: string;
  provider: 'local' | 'facebook' | 'google';
  device_info?: {
    userAgent?: string;
    ipAddress?: string;
  };
  expires_at: string;
  created_at: string;
}

export const mockUserSessions: UserSession[] = [
  {
    id: 'session-1',
    user_id: '1',
    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoiMSIsImlhdCI6MTcxNjA0NDEyMH0',
    provider: 'local',
    device_info: {
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
      ipAddress: '192.168.1.1',
    },
    expires_at: '2026-05-25T10:30:00Z',
    created_at: '2026-05-18T10:30:00Z',
  },
  {
    id: 'session-2',
    user_id: '2',
    token: 'fb_token_session_abc123',
    provider: 'facebook',
    device_info: {
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_6)',
      ipAddress: '203.162.1.50',
    },
    expires_at: '2026-06-17T14:22:00Z',
    created_at: '2026-05-18T14:22:00Z',
  },
];

// ============================================================
// Mock Data: OAuth Connections
// ============================================================

export interface UserOAuthConnection {
  id: string;
  user_id: string;
  provider: 'facebook' | 'google';
  provider_id: string;
  provider_email: string;
  connected_at: string;
  disconnected_at?: string;
}

export const mockOAuthConnections: UserOAuthConnection[] = [
  {
    id: 'oauth-1',
    user_id: '2',
    provider: 'facebook',
    provider_id: '123456789',
    provider_email: 'tranthib@facebook.com',
    connected_at: '2026-02-20T09:15:00Z',
  },
  {
    id: 'oauth-2',
    user_id: '3',
    provider: 'google',
    provider_id: 'google_id_12345',
    provider_email: 'levanc@gmail.com',
    connected_at: '2026-03-10T16:20:00Z',
  },
  {
    id: 'oauth-3',
    user_id: '6',
    provider: 'facebook',
    provider_id: '987654321',
    provider_email: 'hoangmylinh@facebook.com',
    connected_at: '2026-04-05T14:45:00Z',
  },
];

// ============================================================
// Helper Functions
// ============================================================

export function getUserById(id: string): User | undefined {
  return mockUsers.find((user) => user.id === id);
}

export function getUserByEmail(email: string): User | undefined {
  return mockUsers.find((user) => user.email === email);
}

export function getUserByFacebookId(facebookId: string): User | undefined {
  return mockUsers.find((user) => user.facebook_id === facebookId);
}

export function getUserByGoogleId(googleId: string): User | undefined {
  return mockUsers.find((user) => user.google_id === googleId);
}

export function getUsersByRole(role: 'customer' | 'staff' | 'admin'): User[] {
  return mockUsers.filter((user) => user.role === role);
}

export function getActiveUsers(): User[] {
  return mockUsers.filter((user) => user.is_active);
}

export function getUserSessionsByUserId(userId: string): UserSession[] {
  return mockUserSessions.filter((session) => session.user_id === userId);
}

export function getOAuthConnectionsByUserId(userId: string): UserOAuthConnection[] {
  return mockOAuthConnections.filter((conn) => conn.user_id === userId);
}
