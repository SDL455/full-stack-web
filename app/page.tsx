"use client";
import Sidebar from "@/components/Sidebar";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import {
  Package,
  Users,
  ShoppingCart,
  DollarSign,
  TrendingUp,
} from "lucide-react";
export default function Dashboard() {
  const [stats, setStats] = useState<any>({
    products: 0,
    customers: 0,
    orders: 0,
    revenue: 0,
  });
  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    if (!token) {
      location.href = "/login";
      return;
    }
    Promise.all([
      api.get("/products"),
      api.get("/customers"),
      api.get("/orders"),
    ]).then(([p, c, o]) => {
      const revenue = o.data.reduce((s: any, od: any) => s + od.totalAmount, 0);
      setStats({
        products: p.data.length,
        customers: c.data.length,
        orders: o.data.length,
        revenue,
      });
    });
  }, []);
  const cards = [
    {
      label: "ສິນຄ້າທັງໝົດ",
      value: stats.products,
      icon: Package,
      color: "bg-violet-500",
    },
    {
      label: "ລູກຄ້າ",
      value: stats.customers,
      icon: Users,
      color: "bg-cyan-500",
    },
    {
      label: "ອໍເດີ",
      value: stats.orders,
      icon: ShoppingCart,
      color: "bg-amber-500",
    },
    {
      label: "ລາຍໄດ້",
      value: `$${stats.revenue.toFixed(2)}`,
      icon: DollarSign,
      color: "bg-emerald-500",
    },
  ];
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-gray-500 mb-8">ພາບລວມຂອງຮ້ານຄ້າ</p>
        <div className="grid grid-cols-4 gap-6 mb-8">
          {cards.map((c, i) => (
            <div key={i} className="card flex items-center gap-4">
              <div
                className={`w-12 h-12 ${c.color} rounded-xl flex items-center justify-center text-white`}
              >
                <c.icon />
              </div>
              <div>
                <p className="text-gray-500 text-sm">{c.label}</p>
                <p className="text-2xl font-bold">{c.value}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="card">
          <h3 className="font-bold mb-4 flex items-center gap-2">
            <TrendingUp size={18} /> ຍິນດີຕ້ອນຮັບສູ່ LaoShop Admin
          </h3>
          <p className="text-gray-600">
            ລະບົບນີ້ສາມາດຈັດການ ສິນຄ້າ, ໝວດໝູ່, ອໍເດີ, ລູກຄ້າ ໄດ້ຄົບວົງຈອນ. ໃຊ້
            Next.js 14 + Tailwind + Zustand + NestJS API.
          </p>
          <ul className="list-disc ml-6 mt-4 text-sm text-gray-600 space-y-1">
            <li>ເພີ່ມ/ແກ້ໄຂ/ລົບ ສິນຄ້າ ພ້ອມຮູບພາບ</li>
            <li>ຈັດການ ໝວດໝູ່</li>
            <li>ເບິ່ງ ອໍເດີ ແລະ ປ່ຽນສະຖານະ (Pending → Shipping → Delivered)</li>
            <li>ເບິ່ງ ລາຍລະອຽດລູກຄ້າ, ທີ່ຢູ່, ປະຫວັດການສັ່ງຊື້</li>
          </ul>
        </div>
      </main>
    </div>
  );
}
