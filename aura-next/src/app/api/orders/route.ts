import { NextResponse } from "next/server";
import { getCatalogProducts } from "@/lib/catalog-service";
import { prisma } from "@/lib/prisma";
import { SHOP_RULES } from "@/lib/types";

interface OrderItemInput {
  id: number;
  size: string;
  color: string;
  quantity: number;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const rawItems: OrderItemInput[] = Array.isArray(body?.items) ? body.items : [];
    const couponCode = body?.couponCode ? String(body.couponCode).trim().toUpperCase() : null;
    const customerEmail = body?.customerEmail ? String(body.customerEmail).trim().toLowerCase() : null;

    if (rawItems.length === 0) {
      return NextResponse.json({ error: "La bolsa está vacía." }, { status: 400 });
    }

    // Recalcular SIEMPRE precios en el servidor en centavos
    const { products } = await getCatalogProducts();
    const verifiedItems = rawItems
      .map((item) => {
        const prod = products.find((p) => p.id === Number(item.id));
        const qty = Math.max(1, Math.min(20, Math.floor(Number(item.quantity) || 1)));
        if (!prod) return null;
        return {
          productId: prod.id,
          size: String(item.size || prod.sizes[0]),
          colorName: String(item.color || prod.colors[0].name),
          quantity: qty,
          unitPriceCents: Math.round(prod.price * 100)
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    if (verifiedItems.length === 0) {
      return NextResponse.json({ error: "No se encontraron productos válidos." }, { status: 400 });
    }

    const subtotalCents = verifiedItems.reduce((sum, i) => sum + i.unitPriceCents * i.quantity, 0);

    let percentOff = 0;
    let appliedCoupon: string | null = null;
    if (couponCode) {
      if (prisma) {
        try {
          const c = await prisma.coupon.findUnique({ where: { code: couponCode } });
          if (c && c.isActive) {
            percentOff = c.percentOff;
            appliedCoupon = c.code;
          }
        } catch {
          percentOff = SHOP_RULES.defaultCoupons[couponCode] || 0;
          appliedCoupon = percentOff > 0 ? couponCode : null;
        }
      } else {
        percentOff = SHOP_RULES.defaultCoupons[couponCode] || 0;
        appliedCoupon = percentOff > 0 ? couponCode : null;
      }
    }

    const discountCents = Math.round(subtotalCents * (percentOff / 100));
    const shippingCents =
      subtotalCents >= SHOP_RULES.freeShippingFromCents ? 0 : SHOP_RULES.flatShippingCents;
    const totalCents = subtotalCents - discountCents + shippingCents;

    if (prisma) {
      try {
        const created = await prisma.$transaction(async (tx) => {
          const order = await tx.order.create({
            data: {
              customerEmail,
              status: "pending",
              subtotalCents,
              discountCents,
              shippingCents,
              totalCents,
              couponCode: appliedCoupon,
              items: {
                create: verifiedItems
              }
            }
          });

          // Descuento atómico de stock si existe la variante
          for (const item of verifiedItems) {
            await tx.productVariant.updateMany({
              where: {
                productId: item.productId,
                size: item.size,
                colorName: item.colorName,
                stock: { gte: item.quantity }
              },
              data: { stock: { decrement: item.quantity } }
            });
          }
          return order;
        });

        return NextResponse.json({
          ok: true,
          mode: "postgresql",
          orderId: created.id,
          totalCents: created.totalCents
        });
      } catch (err) {
        console.warn("Order DB fallback:", err);
      }
    }

    return NextResponse.json({
      ok: true,
      mode: "local-demo",
      orderId: `DEMO-${Date.now().toString(36).toUpperCase()}`,
      subtotalCents,
      discountCents,
      shippingCents,
      totalCents
    });
  } catch {
    return NextResponse.json({ error: "Error creando el pedido." }, { status: 400 });
  }
}
