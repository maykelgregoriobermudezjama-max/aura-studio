import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { SHOP_RULES } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const code = String(body?.code || "").trim().toUpperCase();

    if (!code) {
      return NextResponse.json({ valid: false, percentOff: 0, message: "Cupón retirado." });
    }

    if (prisma) {
      try {
        const coupon = await prisma.coupon.findUnique({ where: { code } });
        if (coupon && coupon.isActive && (!coupon.expiresAt || coupon.expiresAt > new Date())) {
          return NextResponse.json({
            valid: true,
            code: coupon.code,
            percentOff: coupon.percentOff,
            message: `✓ ${coupon.percentOff}% de descuento exclusivo aplicado`
          });
        }
        return NextResponse.json(
          { valid: false, percentOff: 0, message: "Código no válido o expirado." },
          { status: 404 }
        );
      } catch {
        // Fallback si PostgreSQL no está levantado aún
      }
    }

    const fallbackDiscount = SHOP_RULES.defaultCoupons[code];
    if (fallbackDiscount) {
      return NextResponse.json({
        valid: true,
        code,
        percentOff: fallbackDiscount,
        message: `✓ ${fallbackDiscount}% de descuento exclusivo aplicado`
      });
    }

    return NextResponse.json(
      { valid: false, percentOff: 0, message: "Código no válido. Usa AURA15" },
      { status: 404 }
    );
  } catch {
    return NextResponse.json({ valid: false, message: "Solicitud inválida." }, { status: 400 });
  }
}
