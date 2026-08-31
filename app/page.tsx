"use client";
import Sidebar from "@/components/Sidebar";
import { useEffect, useMemo, useState } from "react";
import { api } from "@/lib/api";
import {
  Package,
  Users,
  ShoppingCart,
  DollarSign,
  TrendingUp,
  Search,
  ChevronLeft,
  ChevronRight,
  Tag,
  Boxes,
} from "lucide-react";

const PAGE_SIZE = 6;

export default function Dashboard() {
  const [stats, setStats] = useState<any>({
    products: 0,
    customers: 0,
    orders: 0,
    revenue: 0,
  });
  const [products, setProducts] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    if (!token) {
      location.href = "/login";
      return;
    }
    setLoading(true);
    Promise.all([
      api.get("/products"),
      api.get("/customers"),
      api.get("/orders"),
    ])
      .then(([p, c, o]) => {
        const revenue = o.data.reduce(
          (s: any, od: any) => s + od.totalAmount,
          0
        );
        setStats({
          products: p.data.length,
          customers: c.data.length,
          orders: o.data.length,
          revenue,
        });
        setProducts(p.data);
      })
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name?.toLowerCase().includes(q) ||
        p.category?.name?.toLowerCase().includes(q)
    );
  }, [products, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  useEffect(() => {
    setPage(1);
  }, [search]);

  const cards = [
    {
      label: "ສິນຄ້າທັງໝົດ",
      value: stats.products,
      icon: Package,
      color: "from-violet-500 to-violet-600",
      iconBg: "bg-violet-100 text-violet-600",
    },
    {
      label: "ລູກຄ້າ",
      value: stats.customers,
      icon: Users,
      color: "from-cyan-500 to-cyan-600",
      iconBg: "bg-cyan-100 text-cyan-600",
    },
    {
      label: "ອໍເດີ",
      value: stats.orders,
      icon: ShoppingCart,
      color: "from-amber-500 to-amber-600",
      iconBg: "bg-amber-100 text-amber-600",
    },
    {
      label: "ລາຍໄດ້",
      value: `$${stats.revenue.toFixed(2)}`,
      icon: DollarSign,
      color: "from-emerald-500 to-emerald-600",
      iconBg: "bg-emerald-100 text-emerald-600",
    },
  ];

  const pageNumbers = useMemo(() => {
    const nums: (number | "...")[] = [];
    const max = totalPages;
    if (max <= 7) {
      for (let i = 1; i <= max; i++) nums.push(i);
    } else {
      nums.push(1);
      const start = Math.max(2, safePage - 1);
      const end = Math.min(max - 1, safePage + 1);
      if (start > 2) nums.push("...");
      for (let i = start; i <= end; i++) nums.push(i);
      if (end < max - 1) nums.push("...");
      nums.push(max);
    }
    return nums;
  }, [safePage, totalPages]);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1 p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-500 mt-1">ພາບລວມຂອງຮ້ານຄ້າ</p>
          </div>
          <div className="hidden md:flex items-center gap-2 text-sm text-gray-500">
            <TrendingUp size={16} className="text-emerald-500" />
            ອັບເດດຫຼ້າສຸດ
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {cards.map((c, i) => (
            <div
              key={i}
              className="card relative overflow-hidden hover:shadow-md transition group"
            >
              <div
                className={`absolute -right-6 -top-6 w-24 h-24 rounded-full bg-gradient-to-br ${c.color} opacity-10 group-hover:opacity-20 transition`}
              />
              <div className="flex items-center gap-4 relative">
                <div
                  className={`w-12 h-12 ${c.iconBg} rounded-xl flex items-center justify-center`}
                >
                  <c.icon size={22} />
                </div>
                <div>
                  <p className="text-gray-500 text-sm">{c.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-0.5">
                    {c.value}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="card lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold flex items-center gap-2 text-gray-900">
                <Boxes size={18} className="text-primary" /> ສິນຄ້າລ່າສຸດ
              </h3>
              <span className="text-xs text-gray-500">
                ທັງໝົດ {filtered.length} ລາຍການ
              </span>
            </div>

            <div className="relative mb-5">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="ຄົ້ນຫາ ຊື່ສິນຄ້າ ຫຼື ໝວດໝູ່..."
                className="input pl-11"
              />
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className="h-24 bg-gray-100 rounded-xl animate-pulse"
                  />
                ))}
              </div>
            ) : pageItems.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                <Package size={40} className="mx-auto mb-3 opacity-40" />
                <p>ບໍ່ພົບສິນຄ້າທີ່ຄົ້ນຫາ</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {pageItems.map((p: any) => (
                  <div
                    key={p.id}
                    className="flex gap-4 p-3 rounded-xl border border-gray-100 hover:border-primary/30 hover:bg-primary/5 transition group"
                  >
                    <img
                      src={p.images?.[0] || "https://picsum.photos/200"}
                      className="w-16 h-16 rounded-lg object-cover"
                      alt={p.name}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 truncate group-hover:text-primary transition">
                        {p.name}
                      </p>
                      <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                        <Tag size={12} />
                        {p.category?.name || "ບໍ່ມີໝວດໝູ່"}
                      </p>
                      <div className="flex items-center justify-between mt-1.5">
                        <p className="text-primary font-bold text-sm">
                          ${p.price}
                        </p>
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full ${
                            (p.stock ?? 0) > 0
                              ? "bg-emerald-50 text-emerald-600"
                              : "bg-red-50 text-red-600"
                          }`}
                        >
                          Stock: {p.stock ?? 0}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {filtered.length > PAGE_SIZE && (
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
                <p className="text-sm text-gray-500">
                  ສະແດງ {(safePage - 1) * PAGE_SIZE + 1}-
                  {Math.min(safePage * PAGE_SIZE, filtered.length)} ຈາກ{" "}
                  {filtered.length}
                </p>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={safePage === 1}
                    className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  {pageNumbers.map((n, i) =>
                    n === "..." ? (
                      <span
                        key={`e-${i}`}
                        className="px-2 text-gray-400 text-sm"
                      >
                        …
                      </span>
                    ) : (
                      <button
                        key={n}
                        onClick={() => setPage(n as number)}
                        className={`min-w-[36px] h-9 rounded-lg text-sm font-medium transition ${
                          safePage === n
                            ? "bg-primary text-white shadow-sm"
                            : "border border-gray-200 hover:bg-gray-50 text-gray-700"
                        }`}
                      >
                        {n}
                      </button>
                    )
                  )}
                  <button
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={safePage === totalPages}
                    className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="card">
            <h3 className="font-bold mb-4 flex items-center gap-2 text-gray-900">
              <TrendingUp size={18} className="text-emerald-500" /> ຍິນດີຕ້ອນຮັບ
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              ລະບົບນີ້ສາມາດຈັດການ ສິນຄ້າ, ໝວດໝູ່, ອໍເດີ, ລູກຄ້າ ໄດ້ຄົບວົງຈອນ. ໃຊ້
              Next.js 14 + Tailwind + NestJS API.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                ເພີ່ມ/ແກ້ໄຂ/ລົບ ສິນຄ້າ ພ້ອມຮູບພາບ
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-500 flex-shrink-0" />
                ຈັດການ ໝວດໝູ່
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0" />
                ເບິ່ງ ອໍເດີ ແລະ ປ່ຽນສະຖານະ
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                ເບິ່ງ ລາຍລະອຽດລູກຄ້າ ແລະ ປະຫວັດການສັ່ງຊື້
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}