"use client";
import { signOut } from "next-auth/react";
import { LogOut } from "lucide-react";

export default function LogOutButton() {
  const handleLogout = () => {
    signOut({
      callbackUrl: "/auth/signin", // Redirige a la página de login después de cerrar sesión
      redirect: true, // Asegura que la redirección ocurra
    });
  };

  return (
    <button
      onClick={handleLogout}
      className="flex w-full items-center rounded-md px-2 py-1 text-red-500 hover:bg-red-100 hover:text-red-700 cursor-pointer"
    >
      <LogOut size={25} />
    </button>
  );
}
