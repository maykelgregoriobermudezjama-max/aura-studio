"use client";

import { useEffect, useState } from "react";
import { FALLBACK_IMG, formatUSD, SUBCAT_LABELS, type Product } from "@/lib/types";

interface QuickViewModalProps {
  product: Product | null;
  allProducts: Product[];
  onClose: () => void;
  onAddToCart: (product: Product, size: string, color: string, quantity: number) => void;
  onOpenSizeGuide: (dept: string) => void;
  onSelectProduct: (product: Product) => void;
}

export default function QuickViewModal({
  product,
  allProducts,
  onClose,
  onAddToCart,
  onOpenSizeGuide,
  onSelectProduct
}: QuickViewModalProps) {
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!product) return;
    setSelectedSize(product.sizes[0] || "Única");
    setSelectedColorIdx(0);
    setQuantity(1);
  }, [product]);

  if (!product) return null;

  const activeColor = product.colors[selectedColorIdx] || product.colors[0];
  const sameDept = allProducts.filter(
    (p) =>
      p.id !== product.id &&
      p.departments.some((d) => product.departments.includes(d)) &&
      (!product.infantSegment || p.infantSegment === product.infantSegment)
  );
  const recommendations = [
    ...sameDept.filter((p) => p.subcategory !== product.subcategory).slice(0, 2)
  ];
  if (recommendations.length < 2) {
    recommendations.push(
      ...sameDept.filter((p) => !recommendations.includes(p)).slice(0, 2 - recommendations.length)
    );
  }

  return (
    <>
      <div className="modal-overlay active" onClick={onClose} />
      <div
        className="quick-view-modal active"
        role="dialog"
        aria-modal="true"
        aria-labelledby="quickViewTitle"
      >
        <button
          type="button"
          className="close-modal-btn"
          aria-label="Cerrar ficha de producto"
          onClick={onClose}
        >
          &times;
        </button>
        <div className="modal-content-grid">
          <div className="modal-gallery">
            <img
              src={activeColor?.image || product.image}
              alt={product.name}
              onError={(e) => {
                e.currentTarget.src = FALLBACK_IMG;
                e.currentTarget.classList.add("img-failed");
              }}
            />
          </div>
          <div className="modal-body">
            <div className="modal-meta-top">
              <span className="modal-category">
                {SUBCAT_LABELS[product.subcategory] || product.subcategory}
              </span>
              <span className="gender-pill-badge" style={{ position: "static" }}>
                {product.departments[0].toUpperCase()}
              </span>
            </div>
            <h2 className="modal-title" id="quickViewTitle">
              {product.name}
            </h2>
            <div className="product-rating">
              <i className="fa-solid fa-star" />
              <strong>{product.rating}</strong>
              <span>({product.reviewsCount} reseñas)</span>
            </div>
            <div className="modal-price-wrap">
              <span className="modal-price">{formatUSD(product.price)}</span>
              {product.originalPrice ? (
                <span className="original-price">{formatUSD(product.originalPrice)}</span>
              ) : null}
            </div>
            <p className="modal-desc">{product.description}</p>

            <div className="option-label">
              <span>
                Talla seleccionada: <strong>{selectedSize}</strong>
              </span>
              <button
                type="button"
                className="size-guide-link"
                onClick={() => onOpenSizeGuide(product.departments[0])}
              >
                <i className="fa-solid fa-ruler-horizontal" /> Guía de Tallas
              </button>
            </div>
            <div className="size-selector">
              {product.sizes.map((sz) => (
                <button
                  key={sz}
                  type="button"
                  className={`size-btn ${sz === selectedSize ? "active" : ""}`}
                  onClick={() => setSelectedSize(sz)}
                >
                  {sz}
                </button>
              ))}
            </div>

            <div className="option-label">
              <span>
                Tono / Acabado: <strong>{activeColor?.name}</strong>
              </span>
            </div>
            <div className="color-selector">
              {product.colors.map((c, idx) => (
                <button
                  key={c.name}
                  type="button"
                  className={`color-option ${idx === selectedColorIdx ? "active" : ""}`}
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                  aria-label={`Color ${c.name}`}
                  onClick={() => setSelectedColorIdx(idx)}
                />
              ))}
            </div>

            <div className="modal-action-row">
              <div className="qty-control">
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Disminuir cantidad"
                >
                  -
                </button>
                <span className="qty-num">{quantity}</span>
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Aumentar cantidad"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                className="btn btn-primary"
                style={{ flexGrow: 1 }}
                onClick={() => {
                  onAddToCart(product, selectedSize, activeColor?.name || "Único", quantity);
                  onClose();
                }}
              >
                <i className="fa-solid fa-bag-shopping" /> Añadir a la Bolsa
              </button>
            </div>

            {recommendations.length > 0 && (
              <div className="complete-look-box">
                <h5>
                  <i className="fa-solid fa-sparkles" /> Completa tu Estilo
                </h5>
                <div className="complete-look-items">
                  {recommendations.map((rec) => (
                    <button
                      key={rec.id}
                      type="button"
                      className="rec-card"
                      onClick={() => onSelectProduct(rec)}
                    >
                      <img src={rec.image} alt={rec.name} loading="lazy" />
                      <div>
                        <h6>{rec.name}</h6>
                        <span>{formatUSD(rec.price)}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
