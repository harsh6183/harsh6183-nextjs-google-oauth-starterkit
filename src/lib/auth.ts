import { PrismaAdapter } from "@auth/prisma-adapter";
import db from "@/lib/db/db";
import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { schema } from "@/lib/schema";
import bcrypt from "bcryptjs";

export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: PrismaAdapter(db),

  session: {
    strategy: "jwt",
  },

  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      authorization: {
        params: {
          prompt: "consent",
          access_type: "offline",
          response_type: "code",
        },
      },
    }),

    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
        try {
          const validatedCredentials = schema.parse(credentials);

          const user = await db.user.findUnique({
            where: { email: validatedCredentials.email },
          });

          if (!user) {
            throw new Error("No account found with this email.");
          }

          if (!user.password) {
            throw new Error(
              "This account was created using Google. Please sign in with Google."
            );
          }

          const isPasswordValid = await bcrypt.compare(
            validatedCredentials.password,
            user.password
          );

          if (!isPasswordValid) {
            throw new Error("Incorrect password.");
          }

          return user;
        } catch (error) {
          console.error("Authorization Error:", error);
          throw new Error("Invalid email or password.");
        }
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.email = user.email;
        token.role = user.role ?? "user";
      }
      return token;
    },

    async session({ session, token }) {
      if (token) {
        session.user.id = token.id;
        session.user.email = token.email;
        session.user.role = token.role;
      }
      return session;
    },
  },

  jwt: {
    secret: process.env.AUTH_SECRET!,
    maxAge: 7 * 24 * 60 * 60, // 7 days
  },

  secret: process.env.AUTH_SECRET!,
  trustHost: true,
});
