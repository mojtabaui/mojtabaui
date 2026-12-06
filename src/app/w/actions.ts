"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { WORKSHOP_COOKIE, isValidCode } from "@/lib/workshop/access";

export async function enterWorkshop(formData: FormData) {
  const code = String(formData.get("code") ?? "");
  if (!isValidCode(code)) redirect("/w?e=1");
  (await cookies()).set(WORKSHOP_COOKIE, code.trim().toUpperCase(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 365 * 3,
    path: "/",
  });
  redirect("/w");
}
