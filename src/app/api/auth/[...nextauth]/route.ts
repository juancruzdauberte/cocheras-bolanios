import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import type { NextAuthOptions } from "next-auth";
import { getUserByEmail } from "@/app/lib/data";

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_ID!,
      clientSecret: process.env.GOOGLE_SECRET!,
      authorization: {
        params: {
          prompt: "consent",
          access_type: "offline",
          response_type: "code",
        },
      },
    }),
  ],

  callbacks: {
    async signIn({ user }) {
      if (!user?.email?.endsWith("@gmail.com")) {
        return false; // Ejemplo de validación sin DB
      }
      return true;
    },

    async jwt({ token, user, account }) {
      if (account && user) {
        try {
          const dbUser = await getUserByEmail(user.email!);

          if (!dbUser) {
            token.error = "UserNotFound";
            return token;
          }

          token.userId = dbUser.id;
          token.email = dbUser.email;
          token.rol = dbUser.rol;
        } catch (error) {
          console.error("Error al buscar usuario en DB:", error);
          token.error = "DatabaseError";
          return token;
        }
      }

      return token;
    },

    async session({ session, token }) {
      if (token && session.user && !token.error) {
        session.user.id = token.userId;
        session.user.rol = token.rol;
      }

      if (token.error) {
        session.user = { id: null, rol: null };
      }

      return session;
    },
  },

  pages: {
    signIn: "/auth/signin",
    error: "/auth/error",
  },

  session: {
    strategy: "jwt",
    maxAge: 24 * 60 * 60,
  },

  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
