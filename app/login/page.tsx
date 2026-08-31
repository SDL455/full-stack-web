"use client";
import { useState } from "react";
import { api } from "@/lib/api";
import { useAuthStore } from "@/lib/store";
import toast, { Toaster } from "react-hot-toast";
export default function Login() {
  const [email, setEmail] = useState("admin@laoshop.la");
  const [password, setPassword] = useState("admin123");
  const setAuth = useAuthStore((s: any) => s.setAuth);
  const handle = async (e: any) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/auth/admin/login", { email, password });
      setAuth(data.user, data.token);
      toast.success("ເຂົ້າສູ່ລະບົບສຳເລັດ");
      location.href = "/";
    } catch {
      toast.error("ອີເມວ ຫຼື ລະຫັດຜ່ານບໍ່ຖືກຕ້ອງ");
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20">
      <Toaster />
      <form onSubmit={handle} className="card w-full max-w-md">
        <h1 className="text-3xl font-bold mb-2">Admin Login</h1>
        <p className="text-gray-500 mb-8">ເຂົ້າສູ່ລະບົບເພື່ອຈັດການຮ້ານ</p>
        <div className="space-y-4">
          <input
            className="input"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            className="input"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="btn-primary w-full py-3">ເຂົ້າສູ່ລະບົບ</button>
          <p className="text-xs text-gray-400 text-center">
            Demo: admin@laoshop.la / admin123
          </p>
        </div>
      </form>
    </div>
  );
}
