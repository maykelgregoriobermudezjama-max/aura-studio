"use client";

import { useState } from "react";
import type { DepartmentSlug } from "@/lib/types";

export type LegalTopic = "privacidad" | "terminos" | "autenticidad" | null;

const LEGAL_COPY: Record<Exclude<LegalTopic, null>, { sub: string; title: string; paragraphs: string[] }> = {
  privacidad: {
    sub: "AURA STUDIO · PRIVACIDAD",
    title: "Política de Privacidad",
    paragraphs: [
      "En AURA Studio tratamos tus datos personales exclusivamente para gestionar pedidos, envíos y comunicaciones a las que te hayas suscrito voluntariamente.",
      "Nunca vendemos ni compartimos información de clientes con terceros con fines publicitarios. Podés solicitar la baja o eliminación de tus datos escribiendo a concierge@aurastudio.com."
    ]
  },
  terminos: {
    sub: "AURA STUDIO · CONDICIONES",
    title: "Términos del Servicio",
    paragraphs: [
      "Todos los precios están expresados en dólares estadounidenses (USD). Los pedidos iguales o superiores a $75 USD cuentan con envío internacional sin cargo.",
      "Aceptamos cambios y devoluciones dentro de los 30 días posteriores a la recepción, siempre que la prenda conserve su etiqueta y empaque original."
    ]
  },
  autenticidad: {
    sub: "AURA STUDIO · GARANTÍA",
    title: "Garantía de Autenticidad & Trazabilidad",
    paragraphs: [
      "Cada pieza de AURA Studio se confecciona en talleres auditados con fibras naturales certificadas: lino europeo, seda lavada, algodón Pima y cuero de curtido vegetal.",
      "Nuestra joyería en oro 18K vermeil y relojería cuenta con certificación de materiales y garantía oficial de 2 años."
    ]
  }
};

interface ModalsAndFooterProps {
  sizeGuideDept: string | null;
  legalTopic: LegalTopic;
  onCloseSizeGuide: () => void;
  onCloseLegal: () => void;
  onSelectDept: (dept: DepartmentSlug) => void;
  onOpenSizeGuide: (dept: string) => void;
  onOpenWishlist: () => void;
  onOpenLegal: (topic: Exclude<LegalTopic, null>) => void;
  onShowToast: (msg: string) => void;
}

export default function ModalsAndFooter({
  sizeGuideDept,
  legalTopic,
  onCloseSizeGuide,
  onCloseLegal,
  onSelectDept,
  onOpenSizeGuide,
  onOpenWishlist,
  onOpenLegal,
  onShowToast
}: ModalsAndFooterProps) {
  const [guideTab, setGuideTab] = useState<"mujer" | "hombre" | "infantil">("mujer");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const activeTab: "mujer" | "hombre" | "infantil" =
    sizeGuideDept === "infantil" || sizeGuideDept === "hombre" || sizeGuideDept === "mujer"
      ? guideTab
      : "mujer";

  async function handleNewsletter(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() })
      });
      if (res.ok) {
        setSubscribed(true);
        setEmail("");
        onShowToast("¡Bienvenido(a) a AURA Studio! Código: AURA15");
      }
    } catch {
      onShowToast("No pudimos registrar el correo en este momento.");
    }
  }

  const legal = legalTopic ? LEGAL_COPY[legalTopic] : null;

  return (
    <>
      <section className="philosophy-section" id="filosofia">
        <div className="section-container">
          <div className="philosophy-grid">
            <div className="philosophy-text">
              <span className="sub-heading">NUESTRO COMPROMISO</span>
              <h2 className="section-title">Moda sin Prisa, Creada para Durar Generaciones</h2>
              <p className="lead">
                En AURA Studio concebimos cada prenda desde talleres artesanales con materias primas nobles:
                lino europeo, seda natural, piel de curtido vegetal y oro 18K.
              </p>
              <div className="philosophy-stats">
                <div className="stat-box">
                  <span className="stat-number">100%</span>
                  <span className="stat-label">Fibras Naturales</span>
                </div>
                <div className="stat-box">
                  <span className="stat-number">0%</span>
                  <span className="stat-label">Plásticos de un solo uso</span>
                </div>
                <div className="stat-box">
                  <span className="stat-number">+16k</span>
                  <span className="stat-label">Clientes en 18 países</span>
                </div>
              </div>
            </div>
            <div className="philosophy-image-composite">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=800&auto=format&fit=crop"
                alt="Taller artesanal de confección"
                className="img-main"
                loading="lazy"
              />
              <div className="floating-seal">
                <i className="fa-solid fa-award" />
                <span>Garantía de Calidad &amp; Trazabilidad</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="reviews-section">
        <div className="section-container">
          <div className="section-header text-center">
            <span className="sub-heading">EXPERIENCIAS REALES</span>
            <h2 className="section-title">Lo que dicen nuestras clientas y clientes</h2>
            <div className="overall-stars">
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <span>4.95 / 5.0 (Valoraciones de compradores verificados)</span>
            </div>
          </div>

          <div className="reviews-grid">
            <div className="review-card">
              <div className="review-stars">
                <i className="fa-solid fa-star" />
                <i className="fa-solid fa-star" />
                <i className="fa-solid fa-star" />
                <i className="fa-solid fa-star" />
                <i className="fa-solid fa-star" />
              </div>
              <p className="review-text">
                &ldquo;El vestido camisero de seda y el bolso Atelier superaron cualquier expectativa. Se nota la dedicación en cada costura.&rdquo;
              </p>
              <div className="reviewer-meta">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop"
                  alt="Valeria M."
                />
                <div>
                  <strong>Valeria Mendoza</strong>
                  <span>Cliente Verificada • Dama</span>
                </div>
              </div>
            </div>

            <div className="review-card">
              <div className="review-stars">
                <i className="fa-solid fa-star" />
                <i className="fa-solid fa-star" />
                <i className="fa-solid fa-star" />
                <i className="fa-solid fa-star" />
                <i className="fa-solid fa-star" />
              </div>
              <p className="review-text">
                &ldquo;El traje sastre de lino para caballero y el reloj Chronos tienen acabado de alta costura con una relación calidad-precio justa.&rdquo;
              </p>
              <div className="reviewer-meta">
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop"
                  alt="Mateo R."
                />
                <div>
                  <strong>Mateo Restrepo</strong>
                  <span>Cliente Verificado • Caballero</span>
                </div>
              </div>
            </div>

            <div className="review-card">
              <div className="review-stars">
                <i className="fa-solid fa-star" />
                <i className="fa-solid fa-star" />
                <i className="fa-solid fa-star" />
                <i className="fa-solid fa-star" />
                <i className="fa-solid fa-star" />
              </div>
              <p className="review-text">
                &ldquo;Los peleles de lino para mi bebé son comodísimos y no irritan su piel. La guía de tallas con meses y centímetros fue sumamente precisa.&rdquo;
              </p>
              <div className="reviewer-meta">
                <img
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop"
                  alt="Camila S."
                />
                <div>
                  <strong>Camila Silva</strong>
                  <span>Cliente Verificada • Infantil</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="newsletter-section">
        <div className="section-container">
          <div className="newsletter-box">
            <span className="sub-heading">PRIVILEGIOS AURA CLUB</span>
            <h2 className="newsletter-title">Recibe 15% OFF en tu primer pedido</h2>
            <p className="newsletter-desc">
              Únete a nuestra lista exclusiva. Recibe accesos anticipados a colecciones cápsula y ventas privadas.
            </p>
            <form className="newsletter-form" onSubmit={handleNewsletter}>
              <div className="input-group">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Ingresa tu correo electrónico..."
                  required
                />
                <button type="submit" className="btn btn-dark">
                  Suscribirme
                </button>
              </div>
              <small className="privacy-notice">
                Respetamos tu privacidad. Puedes darte de baja cuando quieras.
              </small>
            </form>
            {subscribed && (
              <div className="newsletter-feedback">
                <i className="fa-solid fa-circle-check" /> ¡Bienvenido(a) a AURA Studio! Usa el código{" "}
                <strong>AURA15</strong> en tu bolsa.
              </div>
            )}
          </div>
        </div>
      </section>

      {sizeGuideDept && (
        <>
          <div className="modal-overlay active" onClick={onCloseSizeGuide} />
          <div className="size-guide-modal active" role="dialog" aria-modal="true" aria-labelledby="sizeGuideTitle">
            <button
              type="button"
              className="close-modal-btn"
              onClick={onCloseSizeGuide}
              aria-label="Cerrar guía de tallas"
            >
              &times;
            </button>
            <div className="size-guide-content">
              <span className="sub-heading">TABLA DE MEDIDAS &amp; EQUIVALENCIAS</span>
              <h3 id="sizeGuideTitle">Guía de Tallas AURA Studio</h3>
              <p>Todas las medidas se expresan en centímetros como orientación general.</p>

              <div className="guide-tabs-bar">
                {(["mujer", "hombre", "infantil"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    className={`guide-tab-btn ${activeTab === tab ? "active" : ""}`}
                    onClick={() => setGuideTab(tab)}
                  >
                    {tab === "mujer" ? "Mujer" : tab === "hombre" ? "Hombre" : "Infantil (Petit)"}
                  </button>
                ))}
              </div>

              {activeTab === "mujer" && (
                <div className="guide-table-pane active">
                  <table className="size-table">
                    <thead>
                      <tr>
                        <th>Talla</th>
                        <th>Busto (cm)</th>
                        <th>Cintura (cm)</th>
                        <th>Cadera (cm)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td>XS (34)</td><td>80 - 84</td><td>60 - 64</td><td>88 - 92</td></tr>
                      <tr><td>S (36)</td><td>84 - 88</td><td>64 - 68</td><td>92 - 96</td></tr>
                      <tr><td>M (38-40)</td><td>88 - 94</td><td>68 - 74</td><td>96 - 102</td></tr>
                      <tr><td>L (42)</td><td>94 - 102</td><td>74 - 82</td><td>102 - 110</td></tr>
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === "hombre" && (
                <div className="guide-table-pane active">
                  <table className="size-table">
                    <thead>
                      <tr>
                        <th>Talla</th>
                        <th>Pecho (cm)</th>
                        <th>Cintura (cm)</th>
                        <th>Cuello (cm)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td>S (38)</td><td>92 - 96</td><td>78 - 82</td><td>38</td></tr>
                      <tr><td>M (40)</td><td>96 - 102</td><td>82 - 88</td><td>39 - 40</td></tr>
                      <tr><td>L (42)</td><td>102 - 108</td><td>88 - 94</td><td>41 - 42</td></tr>
                      <tr><td>XL (44)</td><td>108 - 116</td><td>94 - 102</td><td>43 - 44</td></tr>
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === "infantil" && (
                <div className="guide-table-pane active">
                  <table className="size-table">
                    <thead>
                      <tr>
                        <th>Talla / Edad</th>
                        <th>Altura Aprox. (cm)</th>
                        <th>Peso Orientativo</th>
                        <th>Pecho (cm)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td>0 - 3 meses</td><td>56 - 62 cm</td><td>3 - 5.5 kg</td><td>40 - 43</td></tr>
                      <tr><td>3 - 6 meses</td><td>62 - 68 cm</td><td>5.5 - 7.5 kg</td><td>43 - 45</td></tr>
                      <tr><td>6 - 12 meses</td><td>68 - 78 cm</td><td>7.5 - 10 kg</td><td>45 - 47</td></tr>
                      <tr><td>12 - 18 meses</td><td>78 - 86 cm</td><td>10 - 12 kg</td><td>47 - 50</td></tr>
                      <tr><td>2 - 3 años</td><td>86 - 98 cm</td><td>12 - 15 kg</td><td>50 - 53</td></tr>
                      <tr><td>4 - 5 años</td><td>98 - 110 cm</td><td>15 - 19 kg</td><td>54 - 57</td></tr>
                      <tr><td>6 - 7 años</td><td>110 - 122 cm</td><td>19 - 24 kg</td><td>58 - 62</td></tr>
                      <tr><td>8 - 9 años</td><td>122 - 134 cm</td><td>24 - 30 kg</td><td>63 - 67</td></tr>
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {legal && (
        <>
          <div className="modal-overlay active" onClick={onCloseLegal} />
          <div className="size-guide-modal legal-modal active" role="dialog" aria-modal="true" aria-labelledby="legalModalTitle">
            <button
              type="button"
              className="close-modal-btn"
              onClick={onCloseLegal}
              aria-label="Cerrar ventana legal"
            >
              &times;
            </button>
            <div className="size-guide-content">
              <span className="sub-heading">{legal.sub}</span>
              <h3 id="legalModalTitle">{legal.title}</h3>
              <div className="legal-modal-body">
                {legal.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      <footer className="site-footer">
        <div className="section-container">
          <div className="footer-grid">
            <div className="footer-col brand-col">
              <a
                href="#catalogo"
                className="brand-logo footer-logo"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectDept("all");
                }}
              >
                <span className="logo-main">AURA</span>
                <span className="logo-sub">STUDIO</span>
              </a>
              <p className="brand-bio">
                Boutique departamental de alta costura y fibras puras. Lujo discreto para damas, caballeros y el universo infantil.
              </p>
              <div className="social-links">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <i className="fa-brands fa-instagram" />
                </a>
                <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" aria-label="Pinterest">
                  <i className="fa-brands fa-pinterest" />
                </a>
                <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                  <i className="fa-brands fa-tiktok" />
                </a>
              </div>
            </div>

            <div className="footer-col">
              <h4>Departamentos</h4>
              <ul>
                <li><a href="#catalogo" onClick={(e) => { e.preventDefault(); onSelectDept("mujer"); }}>Colección Mujer</a></li>
                <li><a href="#catalogo" onClick={(e) => { e.preventDefault(); onSelectDept("hombre"); }}>Colección Hombre</a></li>
                <li><a href="#catalogo" onClick={(e) => { e.preventDefault(); onSelectDept("infantil"); }}>Universo Infantil (Petit)</a></li>
                <li><a href="#catalogo" onClick={(e) => { e.preventDefault(); onSelectDept("all"); }}>Catálogo Completo</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Atención &amp; Guías</h4>
              <ul>
                <li><a href="#guia" onClick={(e) => { e.preventDefault(); onOpenSizeGuide("mujer"); }}>Guía de Tallas &amp; Medidas</a></li>
                <li><a href="#el-look-completo">El Look Completo</a></li>
                <li><a href="#filosofia">Sostenibilidad &amp; Fibras</a></li>
                <li><a href="#favoritos" onClick={(e) => { e.preventDefault(); onOpenWishlist(); }}>Mis Favoritos Guardados</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Información Global</h4>
              <p className="address-text"><i className="fa-solid fa-globe" /> Precios oficiales expresados en USD ($).</p>
              <p className="schedule-text"><i className="fa-regular fa-clock" /> Envíos gratuitos a partir de $75 USD.</p>
              <p className="contact-text"><i className="fa-solid fa-envelope" /> concierge@aurastudio.com</p>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2026 AURA Studio S.A.S. Todos los derechos reservados.</p>
            <div className="legal-links">
              <a href="#privacidad" onClick={(e) => { e.preventDefault(); onOpenLegal("privacidad"); }}>Privacidad</a>
              <a href="#terminos" onClick={(e) => { e.preventDefault(); onOpenLegal("terminos"); }}>Términos del Servicio</a>
              <a href="#autenticidad" onClick={(e) => { e.preventDefault(); onOpenLegal("autenticidad"); }}>Autenticidad</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
