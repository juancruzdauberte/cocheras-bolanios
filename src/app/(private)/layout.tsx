// app/(private)/layout.tsx (VERSIÓN ACTUALIZADA)

// 1. Importa los nuevos componentes desde su

import { Car, ContactRoundIcon, CreditCard, User } from "lucide-react";
import { AuthGuard } from "../components/AuthGuard";
import Sidebar, { SidebarItem } from "../components/SideBar";
import { ReactNode } from "react";
import LogOutButton from "../components/LogoutButton";

export default function PrivateLayout({ children }: { children: ReactNode }) {
  return (
    <AuthGuard>
      <div className="flex">
        {/* 2. El nuevo Sidebar ya es un componente de cliente que maneja su propio estado */}

        <Sidebar>
          {/* Le pasas los SidebarItem como antes */}
          <SidebarItem icon={<Car size={20} />} text="Cocheras" href="/" />
          <SidebarItem
            icon={<ContactRoundIcon size={20} />}
            text="Contratos"
            href="/contract"
          />
          <SidebarItem
            icon={<User size={20} />}
            text="Clientes"
            href="/customers"
          />
          <SidebarItem
            icon={<CreditCard size={20} />}
            text="Pagos"
            href="/payments"
          />
          <LogOutButton />
        </Sidebar>

        <main className="flex-1 p-4 bg-gray-50">{children}</main>
      </div>
    </AuthGuard>
  );
}
