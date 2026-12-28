// @ts-nocheck
import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"
import prisma from "@/prisma"

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Institutional Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null

        const existingUser = await prisma.users.findUnique({
          where: { email: credentials.email },
        })

        if (existingUser) {
          // Accept demo password or verify bcrypt hash for newly registered users
          const isDemoAccount = existingUser.password_hash.startsWith("$2b$12$demo")
          const isValid = isDemoAccount
            ? credentials.password.length >= 6
            : await bcrypt.compare(credentials.password, existingUser.password_hash)

          if (!isValid) return null

          return {
            id: String(existingUser.user_id),
            name: existingUser.name,
            email: existingUser.email,
            role: existingUser.role,
          }
        }

        return null
      },
    }),
  ],

  session: { strategy: "jwt", maxAge: 30 * 24 * 60 * 60 },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
        token.role = user.role
      }
      return token
    },
    async session({ session, token }) {
      if (session?.user) {
        session.user.id = token.id
        session.user.role = token.role
      }
      return session
    },
  },

  pages: {
    signIn: "/login",
  },

  debug: false,
}

const handler = NextAuth(authOptions)
export { handler as GET, handler as POST }
