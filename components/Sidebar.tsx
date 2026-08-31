"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Tags,
  ShoppingCart,
  Users,
  LogOut,
  Store,
} from "lucide-react";
const menu = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/products", label: "ສິນຄ້າ", icon: Package },
  { href: "/categories", label: "ໝວດໝູ່", icon: Tags },
  { href: "/orders", label: "ອໍເດີ", icon: ShoppingCart },
  { href: "/customers", label: "ລູກຄ້າ", icon: Users },
];
export default function Sidebar() {
  const path = usePathname();
  return (
    <aside className="w-64 bg-white border-r h-screen sticky top-0 p-5 flex flex-col">
      <div className="flex items-center gap-3 mb-10">
        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white">
          <Store />
        </div>
        <div>
          <p className="font-bold">LaoShop</p>
          <p className="text-xs text-gray-500">Admin Panel</p>
        </div>
      </div>
      <nav className="flex-1 space-y-2">
        {menu.map((m) => {
          const active = path === m.href;
          return (
            <Link
              key={m.href}
              href={m.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition ${active ? "bg-primary text-white" : "text-gray-600 hover:bg-gray-50"}`}
            >
              <m.icon size={18} />
              {m.label}
            </Link>
          );
        })}
      </nav>
      <button
        onClick={() => {
          localStorage.removeItem("admin_token");
          location.href = "/login";
        }}
        className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-red-50 hover:text-red-600 rounded-xl"
      >
        <LogOut size={18} />
        ອອກຈາກລະບົບ
      </button>
    </aside>
  );
}
