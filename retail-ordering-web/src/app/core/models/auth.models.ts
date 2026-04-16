export interface UserProfile {
  id: number;
  name: string;
  email: string;
  role: 'Admin' | 'Customer' | string;
}

export interface AuthPayload {
  token: string;
  expiresAtUtc: string;
  user: UserProfile;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}
