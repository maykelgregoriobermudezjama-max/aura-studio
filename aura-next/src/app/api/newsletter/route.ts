import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = String(body?.email || "").trim().toLowerCase();

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ ok: false, error: "Correo electrónico inválido." }, { status: 400 });
    }

    if (prisma) {
      try {
        await prisma.newsletterSubscriber.upsert({
          where: { email },
          update: {},
          create: { email, couponCode: "AURA15" }
        });
        return NextResponse.json({ ok: true, mode: "postgresql", couponCode: "AURA15" });
      } catch (err) {
        console.warn("Newsletter fallback:", err);
      }
    }

    return NextResponse.json({ ok: true, mode: "local-demo", couponCode: "AURA15" });
  } catch {
    return NextResponse.json({ ok: false, error: "Error procesando suscripción." }, { status: 400 });
  }
}
