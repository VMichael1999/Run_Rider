import { create } from 'zustand';
import type { UserRole } from '@shared/types';

interface AuthState {
  phone: string;
  countryCode: string;
  role: UserRole | null;
  isAuthenticated: boolean;
  token: string | null;
  setPhone: (phone: string, countryCode: string) => void;
  setAuthenticated: (token: string, role: UserRole) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  phone: '999888777',
  countryCode: '+51',
  role: 'cliente',
  isAuthenticated: true,
  token: 'mock_jwt_token',
  setPhone: (phone, countryCode) => set({ phone, countryCode }),
  setAuthenticated: (token, role) => set({ token, role, isAuthenticated: true }),
  logout: () => set({ token: null, role: null, isAuthenticated: false, phone: '', countryCode: '+51' }),
}));
