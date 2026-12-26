import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-serif",
  display: "swap"
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

export const metadata: Metadata = {
  title: "AURA Studio | Quiet Luxury & Moda Departamental (Hombre, Mujer, Infantil)",
  description:
    "AURA Studio: Boutique departamental de lujo silencioso. Sastrería de lino para Hombre, siluetas fluidas para Mujer y universo orgánico para Infantil.",
  openGraph: {
    type: "website",
    title: "AURA Studio | Boutique Quiet Luxury",
    description:
      "Boutique departamental editorial: Hombre, Mujer e Infantil con sastrería en lino, seda natural y tejidos orgánicos.",
    images: [
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop"
    ]
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${cormorant.variable} ${jakarta.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
