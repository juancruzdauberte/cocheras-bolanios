import { create } from "zustand";
import { Session } from "next-auth";

type UserState = {
  // Usamos los mismos estados que NextAuth para consistencia
  status: "loading" | "authenticated" | "unauthenticated";
  // El usuario puede ser null si no está autenticado.
  // Usa el tipo que definiste en next-auth.d.ts
  user: Session["user"] | null;
  // Acción para actualizar el estado
  setUserSession: (session: {
    user: Session["user"] | null;
    status: UserState["status"];
  }) => void;
};

export const useUserStore = create<UserState>((set) => ({
  user: null,
  status: "loading", // El estado inicial es 'cargando'
  setUserSession: ({ user, status }) => set({ user, status }),
}));
