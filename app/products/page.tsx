"use client";
import Sidebar from "@/components/Sidebar";
import { useEffect, useMemo, useState } from "react";
import { api } from "@/lib/api";
import toast, { Toaster } from "react-hot-toast";
import { Search, ChevronLeft, ChevronRight, Tag, Package } from "lucide-react";

const PAGE_SIZE = 6;

export default function Products() {
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [form, setForm] = useState<any>({
    name: "",
    description: "",
    price: 0,
    stock: 10,
    categoryId: "",
    isFeatured: false,
  });
  const [editing, setEditing] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    Promise.all([api.get("/products"), api.get("/categories")])
      .then(([p, c]) => {
        setProducts(p.data);
        setCategories(c.data);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async (e: any) => {
    e.preventDefault();
    try {
      if (editing) {
        await api.put(`/products/${editing}`, {
          ...form,
          price: Number(form.price),
          stock: Number(form.stock),
          categoryId: Number(form.categoryId),
        });
        setEditing(null);
      } else {
        await api.post("/products", {
          ...form,
          price: Number(form.price),
          stock: Number(form.stock),
          categoryId: Number(form.categoryId),
          images: [`https://picsum.photos/seed/${Date.now()}/500/500`],
        });
      }
      setForm({
        name: "",
        description: "",
        price: 0,
        stock: 10,
        categoryId: "",
        isFeatured: false,
      });
      load();
      toast.success("ສຳເລັດ");
    } catch {
      toast.error("ຜິດພາດ");
    }
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name?.toLowerCase().includes(q) ||
        p.category?.name?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q),
    );
  }, [products, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  useEffect(() => {
    setPage(1);
  }, [search]);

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
        <Toaster />
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">ຈັດການສິນຄ້າ</h1>
            <p className="text-sm text-gray-500 mt-1">
              ທັງໝົດ {products.length} ລາຍການ
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="card h-fit sticky top-8">
            <h3 className="font-bold mb-4 text-gray-900">
              {editing ? "ແກ້ໄຂ" : "ເພີ່ມ"}ສິນຄ້າ
            </h3>
            <form onSubmit={submit} className="space-y-3">
              <input
                className="input"
                placeholder="ຊື່ສິນຄ້າ"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
              <textarea
                className="input"
                placeholder="ລາຍລະອຽດ"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                required
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  className="input"
                  type="number"
                  placeholder="ລາຄາ"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                />
                <input
                  className="input"
                  type="number"
                  placeholder="ສະຕ໋ອກ"
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: e.target.value })}
                />
              </div>
              <select
                className="input"
                value={form.categoryId}
                onChange={(e) =>
                  setForm({ ...form, categoryId: e.target.value })
                }
                required
              >
                <option value="">ເລືອກໝວດໝູ່</option>
                {categories.map((c: any) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isFeatured}
                  onChange={(e) =>
                    setForm({ ...form, isFeatured: e.target.checked })
                  }
                  className="w-4 h-4 accent-primary"
                />
                <span className="text-sm text-gray-700">ສິນຄ້າແນະນຳ</span>
              </label>
              <button className="btn-primary w-full">
                {editing ? "ອັບເດດ" : "ເພີ່ມສິນຄ້າ"}
              </button>
              {editing && (
                <button
                  type="button"
                  onClick={() => {
                    setEditing(null);
                    setForm({
                      name: "",
                      description: "",
                      price: 0,
                      stock: 10,
                      categoryId: "",
                      isFeatured: false,
                    });
                  }}
                  className="btn-secondary w-full"
                >
                  ຍົກເລີກ
                </button>
              )}
            </form>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <div className="card">
              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="ຄົ້ນຫາ ຊື່ສິນຄ້າ, ໝວດໝູ່, ລາຍລະອຽດ..."
                  className="input pl-11"
                />
              </div>
              {search && (
                <p className="text-xs text-gray-500 mt-2">
                  ພົບ {filtered.length} ລາຍການທີ່ກົງກັບ "{search}"
                </p>
              )}
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className="h-32 bg-white rounded-2xl animate-pulse border border-gray-100"
                  />
                ))}
              </div>
            ) : pageItems.length === 0 ? (
              <div className="card text-center py-16 text-gray-400">
                <Package size={48} className="mx-auto mb-3 opacity-40" />
                <p className="font-medium">ບໍ່ພົບສິນຄ້າ</p>
                {search && (
                  <button
                    onClick={() => setSearch("")}
                    className="mt-3 text-sm text-primary hover:underline"
                  >
                    ລ້າງການຄົ້ນຫາ
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {pageItems.map((p: any) => (
                  <div
                    key={p.id}
                    className="card hover:shadow-md transition group"
                  >
                    <div className="flex gap-4">
                      <img
                        src={p.images?.[0] || "https://picsum.photos/200"}
                        className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
                        alt={p.name}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-gray-900 truncate group-hover:text-primary transition">
                          {p.name}
                        </p>
                        <p className="text-sm text-gray-500 line-clamp-2 mt-0.5">
                          {p.description}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <p className="text-primary font-bold">${p.price}</p>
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
                        <p className="text-xs text-gray-400 flex items-center gap-1 mt-1">
                          <Tag size={11} />
                          {p.category?.name || "ບໍ່ມີໝວດໝູ່"}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <button
                        onClick={() => {
                          setEditing(p.id);
                          setForm({
                            name: p.name,
                            description: p.description,
                            price: p.price,
                            stock: p.stock,
                            categoryId: p.categoryId,
                            isFeatured: p.isFeatured,
                          });
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="btn-secondary text-sm flex-1"
                      >
                        ແກ້ໄຂ
                      </button>
                      <button
                        onClick={async () => {
                          if (confirm("ລົບ?")) {
                            await api.delete(`/products/${p.id}`);
                            load();
                            toast.success("ລົບແລ້ວ");
                          }
                        }}
                        className="bg-red-50 text-red-600 px-4 py-2 rounded-xl text-sm flex-1 hover:bg-red-100 transition"
                      >
                        ລົບ
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {filtered.length > PAGE_SIZE && (
              <div className="card">
                <div className="flex items-center justify-between">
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
                      ),
                    )}
                    <button
                      onClick={() =>
                        setPage((p) => Math.min(totalPages, p + 1))
                      }
                      disabled={safePage === totalPages}
                      className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
