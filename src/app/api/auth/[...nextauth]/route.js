// app/api/auth/[...nextauth]/route.js

import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { dbConnect } from "@/lib/mongodb";
import User from "@/models/User";
import UserRole from "@/models/UserRole";
import bcrypt from "bcryptjs";
import sanitize from "mongo-sanitize";
import { z } from "zod";

/**
 * Credential validation schema using Zod
 */
const credentialSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

// ✅ Export authOptions for getServerSession
export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
        try {
          await dbConnect();

          if (!credentials) return null;

          // Validate input
          const parsed = credentialSchema.safeParse({
            email: credentials.email,
            password: credentials.password,
          });

          if (!parsed.success) return null;

          const { email, password } = parsed.data;

          // Sanitize inputs
          const cleanEmail = sanitize(email);
          const cleanPassword = sanitize(password);

          // Find user in DB
          const user = await User.findOne({ email: cleanEmail }).lean();
          if (!user) return null;

          // Compare password
          const isValid = await bcrypt.compare(cleanPassword, user.password);
          if (!isValid) return null;

          // Fetch role
          const userId = user._id?.toString();
          let role = "user";
          try {
            const userRoleDoc = await UserRole.findOne({ user_id: userId }).lean();
            if (userRoleDoc?.role) role = userRoleDoc.role;
          } catch (err) {
            console.log(`Role fetch failed for user ${userId}:`, err);
          }

          // Return safe user object
          return {
            id: userId,
            name: user.fullName || user.name || "",
            email: user.email,
            role,
          };
        } catch (err) {
          console.error("Authorize error:", err);
          return null;
        }
      },
    }),
  ],

  pages: { signIn: "/login" },
  session: { strategy: "jwt" },
  secret: process.env.NEXTAUTH_SECRET,

  callbacks: {
    async jwt({ token, user }) {
      if (user?.role) token.role = user.role;
      return token;
    },

    async session({ session, token }) {
      session.user = session.user || {};
      session.user.role = token?.role || session.user.role || "user";
      session.user.id = token?.sub; // ✅ Add user id to session
      return session;
    },
  },

  debug: process.env.NODE_ENV === "development",
};

// ✅ Export handler for NextAuth
const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
