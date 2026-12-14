import type { Metadata } from "next";
import AuthForm from "@/components/auth/AuthForm";
import { smsEnabled } from "@/lib/auth/sms";

export const metadata: Metadata = {
  title: "ورود به حساب",
  robots: { index: false, follow: true },
  alternates: { canonical: "/auth/login" },
};

interface Props {
  searchParams: Promise<{ callbackUrl?: string; registered?: string }>;
}

export default async function LoginPage({ searchParams }: Props) {
  const { callbackUrl, registered } = await searchParams;
  return (
    <AuthForm
      mode="login"
      callbackUrl={callbackUrl || "/dashboard"}
      smsEnabled={smsEnabled()}
      registered={registered === "1"}
    />
  );
}
