"use client";
import Sidebar from "@/components/Sidebar";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import toast, { Toaster } from "react-hot-toast";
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
  const load = () => {
    api.get("/products").then((r) => setProducts(r.data));
    api.get("/categories").then((r) => setCategories(r.data));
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
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8">
        <Toaster />
        <h1 className="text-2xl font-bold mb-6">ຈັດການສິນຄ້າ</h1>
        <div className="grid grid-cols-3 gap-8">
          <div className="card h-fit">
            <h3 className="font-bold mb-4">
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
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={form.isFeatured}
                  onChange={(e) =>
                    setForm({ ...form, isFeatured: e.target.checked })
                  }
                />
                ສິນຄ້າແນະນຳ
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
          <div className="col-span-2 grid grid-cols-2 gap-4">
            {products.map((p: any) => (
              <div key={p.id} className="card">
                <div className="flex gap-4">
                  <img
                    src={p.images?.[0] || "https://picsum.photos/200"}
                    className="w-20 h-20 rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-bold">{p.name}</p>
                    <p className="text-sm text-gray-500 line-clamp-2">
                      {p.description}
                    </p>
                    <p className="text-primary font-bold mt-1">${p.price}</p>
                    <p className="text-xs text-gray-400">
                      Stock: {p.stock} | {p.category?.name}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2 mt-3">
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
                      }
                    }}
                    className="bg-red-50 text-red-600 px-4 py-2 rounded-xl text-sm flex-1"
                  >
                    ລົບ
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
