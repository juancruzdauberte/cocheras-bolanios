"use client";

import { SessionProvider } from "next-auth/react";
import React, { ReactNode } from "react";
import { SessionSync } from "./components/SessionSync";

export const NextAuthProvider = ({ children }: { children: ReactNode }) => {
  return (
    <SessionProvider>
      <SessionSync />
      {children}
    </SessionProvider>
  );
};
