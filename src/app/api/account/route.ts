import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AVATAR_COOKIE, isAvatarId } from "@/lib/avatars";

/** ویرایش پروفایل: اسم توی دیتابیس، آواتار توی کوکی (توضیحش در lib/avatars) */
export async function PATCH(req: Request) {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;
  if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const body = (await req.json().catch(() => null)) as { name?: unknown; avatar?: unknown } | null;
  if (!body) return NextResponse.json({ error: "bad_request" }, { status: 400 });

  const name = typeof body.name === "string" ? body.name.trim().replace(/\s+/g, " ") : undefined;
  if (name !== undefined && (name.length < 2 || name.length > 60)) {
    return NextResponse.json({ error: "name" }, { status: 400 });
  }
  if (body.avatar !== undefined && !isAvatarId(body.avatar)) {
    return NextResponse.json({ error: "avatar" }, { status: 400 });
  }

  if (name) await prisma.user.update({ where: { id: userId }, data: { name } });

  const res = NextResponse.json({ ok: true });
  if (isAvatarId(body.avatar)) {
    res.cookies.set(AVATAR_COOKIE, `${userId}.${body.avatar}`, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });
  }
  return res;
}
