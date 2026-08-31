"use client";
import Sidebar from "@/components/Sidebar";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
export default function Customers() {
  const [customers, setCustomers] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);
  const load = () => api.get("/customers").then((r) => setCustomers(r.data));
  useEffect(() => {
    load();
  }, []);
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-bold mb-6">ລູກຄ້າ</h1>
        <div className="flex gap-8">
          <div className="flex-1 space-y-3">
            {customers.map((c: any) => (
              <div
                key={c.id}
                onClick={() =>
                  api.get(`/customers/${c.id}`).then((r) => setSelected(r.data))
                }
                className={`card cursor-pointer hover:shadow-md transition ${selected?.id === c.id ? "ring-2 ring-primary" : ""}`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold">
                    {c.name[0]}
                  </div>
                  <div>
                    <p className="font-bold">{c.name}</p>
                    <p className="text-xs text-gray-500">
                      {c.email} • {c.phone}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {selected && (
            <div className="w-96 card h-fit sticky top-8">
              <h3 className="font-bold text-lg">{selected.name}</h3>
              <p className="text-sm text-gray-500">{selected.email}</p>
              <p className="text-sm text-gray-500">{selected.phone}</p>
              <p className="text-sm mt-4">
                <b>ທີ່ຢູ່:</b> {selected.address || "ບໍ່ມີ"}
              </p>
              {selected.latitude && (
                <p className="text-sm">
                  <b>Location:</b> {selected.latitude}, {selected.longitude}
                </p>
              )}
              <p className="text-sm mt-2">
                <b>ສ້າງບັນຊີ:</b>{" "}
                {new Date(selected.createdAt).toLocaleDateString()}
              </p>
              <div className="mt-6">
                <p className="font-bold mb-2">
                  ປະຫວັດສັ່ງຊື້ ({selected.orders?.length || 0})
                </p>
                {selected.orders?.map((o: any) => (
                  <div
                    key={o.id}
                    className="text-xs bg-gray-50 p-2 rounded-lg mb-2 flex justify-between"
                  >
                    <span>
                      {o.orderNumber} - {o.status}
                    </span>
                    <span className="font-bold">${o.totalAmount}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setSelected(null)}
                className="btn-secondary w-full mt-4"
              >
                ປິດ
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
