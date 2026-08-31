import { create } from "zustand";
export const useAuthStore = create<any>((set) => ({
  user: null,
  token: null,
  setAuth: (user: any, token: string) => {
    localStorage.setItem("admin_token", token);
    set({ user, token });
  },
  logout: () => {
    localStorage.removeItem("admin_token");
    set({ user: null, token: null });
  },
}));
