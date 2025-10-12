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
      // Validación básica de email
      if (!user?.email?.endsWith("@gmail.com")) {
        return false;
      }

      // Verificar si el usuario existe en la base de datos
      try {
        const dbUser = await getUserByEmail(user.email);

        if (!dbUser) {
          console.log(`Usuario no encontrado en BD: ${user.email}`);
          // Retornar false para que NextAuth no cree la sesión
          // y redirigir a error con el parámetro correcto
          return "/auth/error?error=UserNotFound";
        }

        // Usuario encontrado, permitir el inicio de sesión
        return true;
      } catch (error) {
        console.error("Error al verificar usuario en BD:", error);
        return "/auth/error?error=DatabaseError";
      }
    },

    async jwt({ token, user, account }) {
      // Solo se ejecuta cuando hay un nuevo login (account existe)
      if (account && user) {
        try {
          const dbUser = await getUserByEmail(user.email!);

          // Este código solo se ejecutará si signIn retornó true
          // por lo que dbUser siempre debería existir aquí
          if (dbUser) {
            token.userId = dbUser.id;
            token.email = dbUser.email;
            token.rol = dbUser.rol;
          } else {
            // Caso de seguridad adicional
            console.error("Usuario pasó signIn pero no existe en JWT callback");
            token.error = "UserNotFound";
          }
        } catch (error) {
          console.error("Error al buscar usuario en JWT callback:", error);
          token.error = "DatabaseError";
        }
      }

      return token;
    },

    async session({ session, token }) {
      // Solo crear sesión válida si no hay errores
      if (token && session.user && !token.error) {
        session.user.id = token.userId as string;
        session.user.rol = token.rol as string;
      } else if (token.error) {
        // Si hay un error en el token, invalidar la sesión
        session.user = {
          id: null,
          rol: null,
          email: null,
          name: null,
          image: null,
        };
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
    maxAge: 24 * 60 * 60, // 24 horas
  },

  events: {
    // Evento que se dispara cuando hay un error de sign in
    async signIn({ user, account, isNewUser }) {
      console.log("Sign in exitoso:", {
        email: user.email,
        isNewUser,
        provider: account?.provider,
      });
    },
  },

  // Configuración adicional de debug (remover en producción)
  debug: process.env.NODE_ENV === "development",

  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
