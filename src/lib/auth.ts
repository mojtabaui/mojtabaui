import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { randomBytes } from "crypto";
import { prisma } from "@/lib/prisma";
import type { NextAuthOptions } from "next-auth";
import { parseIdentity, normalizePhone, phoneEmail } from "@/lib/auth/identity";
import { OTP_COOKIE, readCookie, verifyOtp } from "@/lib/auth/otp";
import { smsEnabled } from "@/lib/auth/sms";
import { isAvatarId } from "@/lib/avatars";

type AuthUser = { id: string; email: string; name: string; role: string; phone: string | null; avatar: string | null };

function toAuthUser(u: { id: string; email: string; name: string; role: string; phone: string | null; avatar?: string | null }): AuthUser {
  return { id: u.id, email: u.email, name: u.name, role: u.role, phone: u.phone, avatar: u.avatar ?? null };
}

export const authOptions: NextAuthOptions = {
  providers: [
    // ورود با ایمیل یا موبایل + رمز عبور.
    // فیلد هنوز اسمش email هست تا فرم‌ها و لینک‌های قدیمی نشکنن.
    CredentialsProvider({
      id: "credentials",
      name: "credentials",
      credentials: {
        email: { label: "Email or phone", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;
        const id = parseIdentity(credentials.email);
        if (!id) return null;

        const user =
          id.kind === "email"
            ? await prisma.user.findUnique({ where: { email: id.email } })
            : await prisma.user.findUnique({ where: { phone: id.phone } });
        if (!user) return null;

        const isValid = await bcrypt.compare(credentials.password, user.password);
        if (!isValid) return null;

        return toAuthUser(user);
      },
    }),

    // ورود با کد پیامکی. اگه شماره حساب نداشته باشه، همین‌جا ساخته می‌شه.
    CredentialsProvider({
      id: "otp",
      name: "otp",
      credentials: {
        phone: { label: "Phone", type: "tel" },
        code: { label: "Code", type: "text" },
        name: { label: "Name", type: "text" },
      },
      async authorize(credentials, req) {
        if (!smsEnabled()) return null;
        const phone = normalizePhone(credentials?.phone ?? "");
        const code = (credentials?.code ?? "").replace(/[^\d۰-۹]/g, "");
        if (!phone || !code) return null;

        const cookieHeader = (req?.headers as Record<string, string> | undefined)?.cookie;
        if (!verifyOtp(readCookie(cookieHeader, OTP_COOKIE), phone, code)) return null;

        let user = await prisma.user.findUnique({ where: { phone } });
        if (!user) {
          const password = await bcrypt.hash(randomBytes(24).toString("hex"), 12);
          user = await prisma.user.create({
            data: {
              name: credentials?.name?.trim() || "دانشجوی ملینا",
              email: phoneEmail(phone),
              phone,
              password,
            },
          });
        }
        return toAuthUser(user);
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, trigger, session }) {
      // ویرایش پروفایل: فقط اسم و آواتار از سمت کاربر عوض می‌شن، بقیهٔ توکن دست‌نخورده.
      // خودِ ذخیره توی دیتابیس کار /api/account هست؛ این‌جا فقط توکن هم‌گام می‌شه.
      if (trigger === "update") {
        if (typeof session?.name === "string") {
          const name = session.name.trim();
          if (name.length >= 2 && name.length <= 60) token.name = name;
        }
        if (isAvatarId(session?.avatar)) token.avatar = session.avatar;
      }
      if (user) {
        token.id = user.id;
        token.role = (user as { role?: string }).role;
        token.phone = (user as { phone?: string | null }).phone ?? null;
        token.avatar = (user as { avatar?: string | null }).avatar ?? null;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
        session.user.phone = (token.phone as string | null) ?? null;
        session.user.avatar = (token.avatar as string | null) ?? null;
      }
      return session;
    },
  },
  pages: { signIn: "/auth/login", error: "/auth/login" },
  session: { strategy: "jwt", maxAge: 60 * 60 * 24 * 60 },
  secret: process.env.NEXTAUTH_SECRET,
};
