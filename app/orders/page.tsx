"use client";
import Sidebar from "@/components/Sidebar";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
export default function Orders() {
  const [orders, setOrders] = useState<any[]>([]);
  const load = () => api.get("/orders").then((r) => setOrders(r.data));
  useEffect(() => {
    load();
  }, []);
  const updateStatus = async (id: number, status: string) => {
    await api.put(`/orders/${id}/status`, { status });
    load();
  };
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-bold mb-6">ອໍເດີທັງໝົດ</h1>
        <div className="space-y-4">
          {orders.map((o: any) => (
            <div key={o.id} className="card">
              <div className="flex justify-between">
                <div>
                  <p className="font-bold">{o.orderNumber}</p>
                  <p className="text-sm text-gray-500">
                    {o.customer?.name} • {o.customer?.email} •{" "}
                    {new Date(o.createdAt).toLocaleString()}
                  </p>
                  <p className="text-sm mt-2">
                    ທີ່ຢູ່: {o.shippingAddress || "ບໍ່ມີ"}{" "}
                    {o.latitude && `(${o.latitude}, ${o.longitude})`}
                  </p>
                  <div className="mt-2 flex gap-2 flex-wrap">
                    {o.items.map((it: any) => (
                      <span
                        key={it.id}
                        className="text-xs bg-gray-100 px-2 py-1 rounded-full"
                      >
                        {it.product?.name} x{it.quantity}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-primary">
                    ${o.totalAmount.toFixed(2)}
                  </p>
                  <p
                    className={`text-xs px-3 py-1 rounded-full inline-block mt-1 ${o.status === "PENDING" ? "bg-amber-100 text-amber-700" : o.status === "DELIVERED" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"}`}
                  >
                    {o.status}
                  </p>
                  <select
                    value={o.status}
                    onChange={(e) => updateStatus(o.id, e.target.value)}
                    className="input mt-2 text-sm"
                  >
                    <option>PENDING</option>
                    <option>CONFIRMED</option>
                    <option>SHIPPING</option>
                    <option>DELIVERED</option>
                    <option>CANCELLED</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
