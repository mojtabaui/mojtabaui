import type { Metadata } from "next";
import AuthForm from "@/components/auth/AuthForm";
import { smsEnabled } from "@/lib/auth/sms";

export const metadata: Metadata = {
  title: "ثبت‌نام رایگان",
  description: "حساب رایگان مدرسه دیزاین ملینا: دانلود فایل‌های آموزشی، دسترسی به دوره‌ها و پیشرفت درس‌ها.",
  alternates: { canonical: "/auth/register" },
  robots: { index: false, follow: true },
};

interface Props {
  searchParams: Promise<{ callbackUrl?: string }>;
}

export default async function RegisterPage({ searchParams }: Props) {
  const { callbackUrl } = await searchParams;
  return <AuthForm mode="register" callbackUrl={callbackUrl || "/dashboard"} smsEnabled={smsEnabled()} />;
}
