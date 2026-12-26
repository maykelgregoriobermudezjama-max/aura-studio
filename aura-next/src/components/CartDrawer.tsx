"use client";

import { useState } from "react";
import {
  FALLBACK_IMG,
  formatUSD,
  SHOP_RULES,
  SUBCAT_LABELS,
  type CartItem,
  type Product
} from "@/lib/types";

interface CartDrawerProps {
  isCartOpen: boolean;
  isWishlistOpen: boolean;
  cart: CartItem[];
  wishlistProducts: Product[];
  discountPercent: number;
  appliedCouponCode: string | null;
  onCloseAll: () => void;
  onUpdateQty: (idx: number, delta: number) => void;
  onRemoveCartItem: (idx: number) => void;
  onToggleWishlist: (productId: number) => void;
  onOpenQuickView: (product: Product) => void;
  onApplyCoupon: (code: string) => Promise<{ ok: boolean; message: string }>;
  onCheckout: () => Promise<void>;
}

export default function CartDrawer({
  isCartOpen,
  isWishlistOpen,
  cart,
  wishlistProducts,
  discountPercent,
  appliedCouponCode,
  onCloseAll,
  onUpdateQty,
  onRemoveCartItem,
  onToggleWishlist,
  onOpenQuickView,
  onApplyCoupon,
  onCheckout
}: CartDrawerProps) {
  const [couponInput, setCouponInput] = useState(appliedCouponCode || "");
  const [couponFeedback, setCouponFeedback] = useState<{ text: string; type: "" | "success" | "error" }>({
    text: "",
    type: ""
  });
  const [submitting, setSubmitting] = useState(false);

  const totalCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const subtotalCents = cart.reduce((sum, i) => sum + Math.round(i.price * 100) * i.quantity, 0);
  const discountCents = Math.round(subtotalCents * (discountPercent / 100));
  const freeShippingReached = subtotalCents >= SHOP_RULES.freeShippingFromCents;
  const shippingCents = cart.length === 0 ? 0 : freeShippingReached ? 0 : SHOP_RULES.flatShippingCents;
  const finalTotalCents = subtotalCents - discountCents + shippingCents;
  const progress = Math.min(100, (subtotalCents / SHOP_RULES.freeShippingFromCents) * 100);
  const remaining = Math.max(0, SHOP_RULES.freeShippingFromCents - subtotalCents) / 100;

  async function handleCouponSubmit() {
    const res = await onApplyCoupon(couponInput);
    setCouponFeedback({ text: res.message, type: res.ok ? "success" : "error" });
  }

  async function handleCheckoutClick() {
    setSubmitting(true);
    try {
      await onCheckout();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <div
        className={`cart-overlay ${isCartOpen || isWishlistOpen ? "active" : ""}`}
        onClick={onCloseAll}
      />

      <aside
        className={`cart-drawer ${isCartOpen ? "active" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!isCartOpen}
        aria-label="Bolsa de compras"
      >
        <div className="cart-header">
          <div className="cart-header-title">
            <h3>Tu Bolsa de Compras</h3>
            <span className="cart-items-counter">
              {totalCount} {totalCount === 1 ? "artículo" : "artículos"}
            </span>
          </div>
          <button type="button" className="close-cart-btn" onClick={onCloseAll} aria-label="Cerrar bolsa">
            &times;
          </button>
        </div>

        <div className="shipping-meter">
          <div className="meter-text">
            {freeShippingReached ? (
              <span>
                <i className="fa-solid fa-check" aria-hidden="true" />{" "}
                <strong>¡Felicidades! Tienes Envío Internacional Gratuito</strong>
              </span>
            ) : (
              <span>
                ¡Te faltan <strong>{formatUSD(remaining)}</strong> para envío gratis!
              </span>
            )}
          </div>
          <div className="meter-bar-track">
            <div className="meter-bar-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="cart-items-list">
          {cart.length === 0 ? (
            <div className="cart-empty-message">
              <i className="fa-solid fa-bag-shopping" />
              <p>Tu bolsa de compras está vacía.</p>
              <span>Explora nuestras colecciones de Hombre, Mujer e Infantil.</span>
            </div>
          ) : (
            cart.map((item, idx) => (
              <div className="cart-item" key={`${item.id}-${item.size}-${item.color}`}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item-img"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMG;
                  }}
                />
                <div className="cart-item-details">
                  <button
                    type="button"
                    className="cart-item-remove"
                    onClick={() => onRemoveCartItem(idx)}
                    aria-label={`Eliminar ${item.name}`}
                  >
                    &times;
                  </button>
                  <h4 className="cart-item-title">{item.name}</h4>
                  <span className="cart-item-meta">
                    {item.department.toUpperCase()} • Talla: {item.size} • {item.color}
                  </span>
                  <div className="cart-item-bottom">
                    <div className="qty-control">
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() => onUpdateQty(idx, -1)}
                        aria-label="Quitar una unidad"
                      >
                        -
                      </button>
                      <span className="qty-num">{item.quantity}</span>
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() => onUpdateQty(idx, 1)}
                        aria-label="Añadir una unidad"
                      >
                        +
                      </button>
                    </div>
                    <span className="cart-item-price">{formatUSD(item.price * item.quantity)}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="cart-footer">
          <div className="coupon-box">
            <input
              type="text"
              value={couponInput}
              onChange={(e) => setCouponInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleCouponSubmit();
                }
              }}
              placeholder="Código (ej: AURA15)"
              aria-label="Código de descuento"
              autoComplete="off"
            />
            <button type="button" onClick={handleCouponSubmit}>
              Aplicar
            </button>
          </div>
          <div className={`coupon-message ${couponFeedback.type}`}>{couponFeedback.text}</div>

          <div className="cart-totals">
            <div className="total-row">
              <span>Subtotal</span>
              <span>{formatUSD(subtotalCents / 100)}</span>
            </div>
            {discountCents > 0 && (
              <div className="total-row discount-row">
                <span>Descuento aplicado</span>
                <span>-{formatUSD(discountCents / 100)}</span>
              </div>
            )}
            <div className="total-row">
              <span>Envío</span>
              <span>
                {cart.length === 0
                  ? "Calculado al pagar"
                  : freeShippingReached
                    ? "GRATIS"
                    : `${formatUSD(SHOP_RULES.flatShippingCents / 100)} USD`}
              </span>
            </div>
            <div className="total-row final-total">
              <span>Total Estimado</span>
              <strong>{formatUSD(finalTotalCents / 100)}</strong>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-checkout"
            disabled={submitting}
            onClick={handleCheckoutClick}
          >
            <span>{submitting ? "Registrando pedido..." : "Proceder al Pago Seguro en USD"}</span>
            <i className="fa-solid fa-lock" />
          </button>

          <div className="secure-badges">
            <span>
              <i className="fa-solid fa-shield-halved" aria-hidden="true" /> Pago cifrado y garantía de autenticidad
            </span>
            <div className="payment-icons">
              <i className="fa-brands fa-cc-visa" />
              <i className="fa-brands fa-cc-mastercard" />
              <i className="fa-brands fa-apple-pay" />
            </div>
          </div>
        </div>
      </aside>

      <aside
        className={`cart-drawer wishlist-drawer ${isWishlistOpen ? "active" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!isWishlistOpen}
        aria-label="Favoritos guardados"
      >
        <div className="cart-header">
          <div className="cart-header-title">
            <h3>Tus Favoritos Guardados</h3>
          </div>
          <button type="button" className="close-cart-btn" onClick={onCloseAll} aria-label="Cerrar favoritos">
            &times;
          </button>
        </div>
        <div className="cart-items-list">
          {wishlistProducts.length === 0 ? (
            <div className="cart-empty-message">
              <i className="fa-regular fa-heart" />
              <p>Aún no tienes piezas favoritas.</p>
              <span>Pulsa el icono de corazón en cualquier prenda para guardarla.</span>
            </div>
          ) : (
            wishlistProducts.map((p) => (
              <div className="cart-item" key={p.id}>
                <img src={p.image} alt={p.name} className="cart-item-img" loading="lazy" />
                <div className="cart-item-details">
                  <button
                    type="button"
                    className="cart-item-remove"
                    onClick={() => onToggleWishlist(p.id)}
                    aria-label="Quitar de favoritos"
                  >
                    &times;
                  </button>
                  <h4 className="cart-item-title">{p.name}</h4>
                  <span className="cart-item-meta">
                    {p.departments[0].toUpperCase()} • {SUBCAT_LABELS[p.subcategory] || p.subcategory}
                  </span>
                  <div className="cart-item-bottom">
                    <span className="cart-item-price">{formatUSD(p.price)}</span>
                    <button
                      type="button"
                      className="btn btn-sm btn-primary"
                      onClick={() => {
                        onCloseAll();
                        onOpenQuickView(p);
                      }}
                    >
                      Elegir Talla
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </>
  );
}
