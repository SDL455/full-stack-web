"use client";
import Sidebar from "@/components/Sidebar";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
export default function Categories() {
  const [cats, setCats] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const load = () => api.get("/categories").then((r) => setCats(r.data));
  useEffect(() => {
    load();
  }, []);
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-bold mb-6">ໝວດໝູ່</h1>
        <div className="flex gap-8">
          <div className="card w-80 h-fit">
            <h3 className="font-bold mb-4">ເພີ່ມໝວດໝູ່</h3>
            <input
              className="input mb-3"
              placeholder="ຊື່ໝວດໝູ່"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              className="input mb-3"
              placeholder="ຄຳອະທິບາຍ"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
            />
            <button
              onClick={async () => {
                if (!name) return;
                await api.post("/categories", {
                  name,
                  description: desc,
                  image: `https://picsum.photos/seed/cat${Date.now()}/200`,
                });
                setName("");
                setDesc("");
                load();
              }}
              className="btn-primary w-full"
            >
              ເພີ່ມ
            </button>
          </div>
          <div className="flex-1 grid grid-cols-3 gap-4">
            {cats.map((c: any) => (
              <div key={c.id} className="card">
                <p className="font-bold">{c.name}</p>
                <p className="text-sm text-gray-500">{c.description}</p>
                <p className="text-xs mt-2 text-gray-400">
                  {c._count?.products || 0} ສິນຄ້າ
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
