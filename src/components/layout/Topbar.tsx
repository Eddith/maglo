"use client";
import { useUIStore } from "@/store/ui";

export default function Topbar() {
  const toggle = useUIStore((s) => s.toggleSidebar);
  return (
    <header className="flex items-center justify-between border-b border-neutral-100 bg-white px-4 py-3">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <button onClick={toggle} className="md:hidden">
        ☰
      </button>
      <div className="ml-auto flex items-center gap-4">
        <button className="text-neutral-500">🔍</button>
        <div className="h-8 w-8 rounded-full bg-neutral-200" />
      </div>
    </header>
  );
}
