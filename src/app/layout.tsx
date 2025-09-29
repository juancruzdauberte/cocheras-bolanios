import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Car, ContactRoundIcon, CreditCard, User } from "lucide-react";
import { SidebarItem } from "./components/SideBar";
import Sidebar from "./components/SideBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cocheras Bolaños",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <section className="flex w-full">
          <Sidebar>
            <SidebarItem icon={<Car size={25} />} text="Cocheras" href="/" />
            <SidebarItem
              icon={<User size={25} />}
              text="Clientes"
              href="/customers"
            />
            <SidebarItem
              icon={<CreditCard size={25} />}
              text="Pagos"
              href="/payments"
            />
            <SidebarItem
              icon={<ContactRoundIcon size={25} />}
              text="Contratos"
              href="/contract"
            />
          </Sidebar>
          <main className="flex-1">{children}</main>
        </section>
      </body>
    </html>
  );
}
