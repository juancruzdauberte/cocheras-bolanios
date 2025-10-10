// en components/SessionSync.tsx (o un nombre similar)

"use client";

import { useSession } from "next-auth/react";
import { useEffect } from "react";
import { useUserStore } from "../stores/user.store";

export const SessionSync = () => {
  const { data: session, status } = useSession();
  const { setUserSession } = useUserStore();

  // useEffect se ejecutará cada vez que la sesión o el estado cambien.
  useEffect(() => {
    // Cuando cambie, actualizamos el store de Zustand.
    setUserSession({
      user: session?.user ?? null,
      status: status,
    });
  }, [session, status, setUserSession]);

  // Este componente no necesita renderizar nada en la UI.
  return null;
};
