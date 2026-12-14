import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { parseIdentity, phoneEmail, normalizePhone } from "@/lib/auth/identity";

/**
 * ثبت‌نام با ایمیل یا موبایل.
 * بدنه: { name, identifier, password }  —  شکل قدیمی { name, email, phone, password } هم پذیرفته می‌شه.
 */
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const name = String(body.name ?? "").trim();
  const password = String(body.password ?? "");
  const id = parseIdentity(String(body.identifier ?? body.email ?? ""));

  if (!name || name.length > 80) {
    return NextResponse.json({ error: "اسمت رو بنویس" }, { status: 400 });
  }
  if (!id) {
    return NextResponse.json({ error: "یک ایمیل یا شمارهٔ موبایل درست وارد کن" }, { status: 400 });
  }
  if (password.length < 8 || password.length > 128) {
    return NextResponse.json({ error: "رمز عبور باید حداقل ۸ کاراکتر باشد" }, { status: 400 });
  }

  // اگه با ایمیل ثبت‌نام کرده و شماره هم داده، اون هم ذخیره می‌شه
  const extraPhone = id.kind === "email" && body.phone ? normalizePhone(String(body.phone)) : null;
  const email = id.kind === "email" ? id.email : phoneEmail(id.phone);
  const phone = id.kind === "phone" ? id.phone : extraPhone;

  const existing = await prisma.user.findFirst({
    where: { OR: [{ email }, ...(phone ? [{ phone }] : [])] },
    select: { id: true },
  });
  if (existing) {
    return NextResponse.json(
      { error: id.kind === "email" ? "با این ایمیل قبلاً ثبت‌نام شده؛ وارد شو" : "با این شماره قبلاً ثبت‌نام شده؛ وارد شو" },
      { status: 409 },
    );
  }

  const hashed = await bcrypt.hash(password, 12);
  const user = await prisma.user.create({ data: { name, email, phone, password: hashed } });

  return NextResponse.json({ id: user.id }, { status: 201 });
}
