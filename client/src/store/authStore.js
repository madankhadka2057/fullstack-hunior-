import { create } from 'zustand';
import { getMe } from '../api/services';

const useAuthStore = create((set, get) => ({
  user: JSON.parse(localStorage.getItem('user') || 'null'),
  token: localStorage.getItem('token') || null,
  loading: true,
  hello: "",

  // Computed
  get isAuthenticated() {
    const { token, user } = get();
    return !!token && !!user;
  },

  // Actions
  login: (userData, tokenValue) => {
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('token', tokenValue);
    set({ user: userData, token: tokenValue });
    window.location.reload();
  },

  logout: () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    set({ user: null, token: null });
    window.location.reload();
  },

  verifyAuth: async () => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const res = await getMe();
        const userData = res.data.user;
        localStorage.setItem('user', JSON.stringify(userData));
        set({ user: userData, loading: false });
      } catch {
        // Token is invalid or expired
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        set({ user: null, token: null, loading: false });
      } finally {
        set({ loading: false, hello: "hello madan" });
      }
    } else {
      set({ loading: false });
    }
  },
}));

export default useAuthStore;
