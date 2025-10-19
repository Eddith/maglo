"use client";
import clsx from "clsx";
import { useUIStore } from "@/store/ui";
import useLogout from "@/services/auth/logout";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  HomeIcon,
  InvoicesIcon,
  HelpIcon,
  SettingsIcon,
  TransactionIcon,
  WalletsIcon,
  LogoutIcon,
} from "../icons";

const items = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: <HomeIcon width={20} height={20} />,
    active: true,
  },
  {
    label: "Transactions",
    href: "#",
    icon: <TransactionIcon width={20} height={20} />,
    active: false,
  },
  {
    label: "Invoices",
    href: "#",
    icon: <InvoicesIcon width={20} height={20} />,
    active: false,
  },
  {
    label: "My Wallets",
    href: "#",
    icon: <WalletsIcon width={20} height={20} />,
    active: false,
  },
  {
    label: "Settings",
    href: "#",
    icon: <SettingsIcon width={20} height={20} />,
    active: false,
  },
];

export default function Sidebar() {
  const open = useUIStore((s) => s.sidebarOpen);
  const router = useRouter();

  const { mutate: logout } = useLogout({
    onSuccess: () => {
      router.push("/auth");
    },
  });

  return (
    <aside
      className={clsx(
        "bg-white border-r border-neutral-100 transition-all flex flex-col justify-between h-screen",
        open ? "w-60" : "w-16",
        "hidden md:flex"
      )}
    >
      <Image
        src="/assets/logo.svg"
        alt="logo"
        width={122}
        height={30}
        className="p-4"
        priority
      />
      <nav className="space-y-1 px-2 mt-6">
        {items.map((i) => (
          <a
            key={i.label}
            href={i.href}
            className={clsx(
              "flex items-center gap-3 rounded-lg p-5 text-sm hover:bg-neutral-100",
              i.active && "bg-[#C8EE44]"
            )}
          >
            <span>{i.icon}</span>
            <span className={clsx(!open && "hidden")}>{i.label}</span>
          </a>
        ))}
      </nav>
      <div className="mt-auto p-4 text-sm text-neutral-500 mb-10">
        <a href="#" className="py-2 flex items-center gap-3">
          <HelpIcon width={20} height={20} />
          Help
        </a>
        <a
          href="#"
          onClick={() => logout()}
          className="py-2 flex items-center gap-3"
        >
          <LogoutIcon width={20} height={20} />
          Logout
        </a>
      </div>
    </aside>
  );
}
