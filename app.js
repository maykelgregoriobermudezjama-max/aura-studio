/**
 * AURA STUDIO - Luxury Fashion & Department Store Engine
 * Arquitectura Departamental: HOMBRE | MUJER | INFANTIL (Niños, Niñas, Bebés)
 * Quiet Luxury & Editorial Commerce - Precios en USD
 */

// =========================================================================
// 1. BASE DE DATOS MAESTRA DE PRODUCTOS
// Clasificación estricta por departamento, categoría, subcategoría y segmento
// =========================================================================

const PRODUCTS = [
  {
    "id": 101,
    "departments": [
      "hombre"
    ],
    "infantSegment": null,
    "category": "ropa",
    "subcategory": "trajes",
    "name": "Traje Sastre Dos Piezas en Lino Puro Italiano",
    "price": 340,
    "originalPrice": 420,
    "rating": 5,
    "reviewsCount": 68,
    "badgeLabel": "Sastrería Artesanal",
    "tag": "bestseller",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Confección desestructurada con hombros naturales y caída italiana. Tejido de lino europeo de hilado noble y forro interior de seda transpirable.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Arena Crudo",
        "hex": "#DCD4C7",
        "image": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop"
      },
      {
        "name": "Negro Carbón",
        "hex": "#2C2926",
        "image": "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 102,
    "departments": [
      "hombre"
    ],
    "infantSegment": null,
    "category": "ropa",
    "subcategory": "trajes",
    "name": "Smoking Gala Slim Fit en Terciopelo & Solapa Raso",
    "price": 490,
    "originalPrice": 580,
    "rating": 5,
    "reviewsCount": 42,
    "badgeLabel": "Edición Etiqueta Negra",
    "tag": "new",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Corte smoking contemporáneo con solapa chal en satén puro de seda. Acabado sobrio para ocasiones de estricta gala.",
    "sizes": [
      "38R",
      "40R",
      "42R",
      "44R"
    ],
    "colors": [
      {
        "name": "Negro Absoluto",
        "hex": "#121110",
        "image": "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 103,
    "departments": [
      "hombre"
    ],
    "infantSegment": null,
    "category": "ropa",
    "subcategory": "camisas",
    "name": "Camisa Resort Cuello Mao en Lino Lavado",
    "price": 58,
    "originalPrice": 75,
    "rating": 4.9,
    "reviewsCount": 114,
    "badgeLabel": "Esencial",
    "tag": "bestseller",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Corte relajado y fresco. Botones cosidos en cruz con concha nacarada natural y cuello mao de porte sobrio.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Blanco Marfil",
        "hex": "#FAF8F5",
        "image": "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=800&auto=format&fit=crop"
      },
      {
        "name": "Arena Suave",
        "hex": "#C8B9A6",
        "image": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 104,
    "departments": [
      "hombre"
    ],
    "infantSegment": null,
    "category": "ropa",
    "subcategory": "camisas",
    "name": "Camiseta Básica Cuello Redondo Algodón Pima",
    "price": 24,
    "originalPrice": 32,
    "rating": 4.9,
    "reviewsCount": 230,
    "badgeLabel": "Básico de Lujo",
    "tag": "sale",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Algodón Pima peruano 100% de fibra extra larga (220 GSM). Tacto aterciopelado que mantiene su forma lavado tras lavado.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      {
        "name": "Blanco Puro",
        "hex": "#FFFFFF",
        "image": "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop"
      },
      {
        "name": "Negro Carbón",
        "hex": "#1A1918",
        "image": "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 105,
    "departments": [
      "hombre"
    ],
    "infantSegment": null,
    "category": "ropa",
    "subcategory": "pantalones",
    "name": "Pantalón Sartorial con Ajustadores de Hebilla",
    "price": 78,
    "originalPrice": 95,
    "rating": 4.9,
    "reviewsCount": 135,
    "badgeLabel": "Favorito",
    "tag": "bestseller",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Tiro medio-alto sin trabillas de cinturón; incluye ajustadores laterales en latón vintage para ajuste milimétrico de cintura.",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "colors": [
      {
        "name": "Beige Tostado",
        "hex": "#D5CCBD",
        "image": "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 106,
    "departments": [
      "hombre"
    ],
    "infantSegment": null,
    "category": "ropa",
    "subcategory": "pantalones",
    "name": "Pantalón Chino Clásico en Gabardina Elástica",
    "price": 45,
    "originalPrice": 58,
    "rating": 4.8,
    "reviewsCount": 89,
    "badgeLabel": "Diario Elegante",
    "tag": "new",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Algodón satinado con 3% elastano para movilidad libre. Pernera recta cónica con bolsillos traseros con botón.",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "colors": [
      {
        "name": "Camel Arena",
        "hex": "#C5A880",
        "image": "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 107,
    "departments": [
      "hombre"
    ],
    "infantSegment": null,
    "category": "calzado",
    "subcategory": "calzado",
    "name": "Mocasines Penny en Cuero Vacuno Suave Cosido Blake",
    "price": 165,
    "originalPrice": 210,
    "rating": 5,
    "reviewsCount": 52,
    "badgeLabel": "Hecho en España",
    "tag": "bestseller",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Piel de becerro de grano fino con suela de cuero tratada. Máxima flexibilidad y elegancia sin calcetines.",
    "sizes": [
      "40",
      "41",
      "42",
      "43",
      "44"
    ],
    "colors": [
      {
        "name": "Café Moca",
        "hex": "#54382B",
        "image": "https://images.unsplash.com/photo-1533867617858-e7b97e060509?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1533867617858-e7b97e060509?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 108,
    "departments": [
      "hombre"
    ],
    "infantSegment": null,
    "category": "accesorios",
    "subcategory": "relojes",
    "name": "Reloj Cronógrafo Suizo 'Chronos V' Bisel Dorado & Zafiro",
    "price": 380,
    "originalPrice": 480,
    "rating": 5,
    "reviewsCount": 165,
    "badgeLabel": "Alta Relojería",
    "tag": "bestseller",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Cristal de zafiro irrayable, movimiento cronógrafo de precisión y correa de becerro legítimo con cierre desplegable.",
    "sizes": [
      "40mm",
      "42mm"
    ],
    "colors": [
      {
        "name": "Bisel Oro & Cuero Café",
        "hex": "#D4AF37",
        "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 109,
    "departments": [
      "hombre"
    ],
    "infantSegment": null,
    "category": "accesorios",
    "subcategory": "billeteras",
    "name": "Billetera Bifold Cuero Graneado con Bloqueo RFID",
    "price": 32,
    "originalPrice": 45,
    "rating": 4.9,
    "reviewsCount": 174,
    "badgeLabel": "Top Ventas",
    "tag": "bestseller",
    "isUnisex": false,
    "isDemoData": true,
    "description": "8 ranuras para tarjetas, doble fuelle para billetes estirados y lámina interna certificada anti-clonación RFID.",
    "sizes": [
      "Bifold Estándar"
    ],
    "colors": [
      {
        "name": "Café Moca",
        "hex": "#5C4033",
        "image": "https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 110,
    "departments": [
      "hombre"
    ],
    "infantSegment": null,
    "category": "fragancias",
    "subcategory": "perfumes",
    "name": "Extrait de Parfum 'Oud & Tabac Noir' (100ml)",
    "price": 135,
    "originalPrice": 175,
    "rating": 5,
    "reviewsCount": 128,
    "badgeLabel": "Alta Concentración",
    "tag": "bestseller",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Concentración del 30% en aceites de autor: madera de oud de Camboya, tabaco de pipa mielado, incienso y vainilla Bourbon.",
    "sizes": [
      "100 ml"
    ],
    "colors": [
      {
        "name": "Frasco Ébano Mate",
        "hex": "#1F1C18",
        "image": "https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 111,
    "departments": [
      "hombre"
    ],
    "infantSegment": null,
    "category": "accesorios",
    "subcategory": "accesorios",
    "name": "Collar Cadena Maciza Eslabón Figaró Oro 18K Vermeil",
    "price": 49,
    "originalPrice": 65,
    "rating": 4.8,
    "reviewsCount": 95,
    "badgeLabel": "Joyería Hombre",
    "tag": "bestseller",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Grosor de 4mm. Baño reforzado de 3 micras resistente al agua, perfumes y sudor, con cierre de mosquetón de seguridad.",
    "sizes": [
      "50 cm",
      "55 cm",
      "60 cm"
    ],
    "colors": [
      {
        "name": "Oro 18K Vermeil",
        "hex": "#D4AF37",
        "image": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 112,
    "departments": [
      "hombre"
    ],
    "infantSegment": null,
    "category": "ropa",
    "subcategory": "trajes",
    "name": "Blazer Desestructurado en Espiga de Seda & Lino",
    "price": 220,
    "originalPrice": 280,
    "rating": 4.9,
    "reviewsCount": 64,
    "badgeLabel": "Edición Riviera",
    "tag": "bestseller",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Tejido italiano ultraligero con textura de espiga sutil. Solapas de muesca impecables y doble abertura trasera.",
    "sizes": [
      "48",
      "50",
      "52",
      "54"
    ],
    "colors": [
      {
        "name": "Azul Marino Intenso",
        "hex": "#1A2849",
        "image": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 113,
    "departments": [
      "hombre"
    ],
    "infantSegment": null,
    "category": "ropa",
    "subcategory": "camisas",
    "name": "Camisa Sartorial en Popelín de Algodón Egipcio Giza",
    "price": 68,
    "originalPrice": 88,
    "rating": 5,
    "reviewsCount": 78,
    "badgeLabel": "Corte Ejecutivo",
    "tag": "new",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Hilado doble cabo 120/2 de suavidad sedosa superior. Cuello semicutaway reforzado y puños dobles franceses.",
    "sizes": [
      "38",
      "39",
      "40",
      "41",
      "42"
    ],
    "colors": [
      {
        "name": "Celeste Suave",
        "hex": "#D6E4F0",
        "image": "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 114,
    "departments": [
      "hombre"
    ],
    "infantSegment": null,
    "category": "ropa",
    "subcategory": "camisas",
    "name": "Polo en Hilo de Escocia de Punto Fino & Cuero",
    "price": 52,
    "originalPrice": 68,
    "rating": 4.8,
    "reviewsCount": 82,
    "badgeLabel": "Textura Fina",
    "tag": "bestseller",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Punto milano en algodón mercerizado de brillo discreto. Tapeta sin botones de estilo retro chic.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "Verde Oliva Profundo",
        "hex": "#3B4436",
        "image": "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 115,
    "departments": [
      "hombre"
    ],
    "infantSegment": null,
    "category": "ropa",
    "subcategory": "pantalones",
    "name": "Pantalón Gurkha Sartorial de Tiro Alto con Pliegues",
    "price": 85,
    "originalPrice": 110,
    "rating": 4.9,
    "reviewsCount": 57,
    "badgeLabel": "Diseño Exclusivo",
    "tag": "new",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Cinturón doble cruzado integrado con hebillas de cuerno. Silueta majestuosa con doble pinza frontal inglesa.",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "colors": [
      {
        "name": "Arena Desierto",
        "hex": "#D8C7A5",
        "image": "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 116,
    "departments": [
      "hombre"
    ],
    "infantSegment": null,
    "category": "ropa",
    "subcategory": "pantalones",
    "name": "Bermuda Sartorial en Lino Puro con Dobladillo Italiano",
    "price": 48,
    "originalPrice": 62,
    "rating": 4.8,
    "reviewsCount": 46,
    "badgeLabel": "Verano Riviera",
    "tag": "sale",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Corte por encima de la rodilla con bajo vuelto de 4cm. Perfecta para estilismos de terraza estival y náutica.",
    "sizes": [
      "30",
      "32",
      "34",
      "36"
    ],
    "colors": [
      {
        "name": "Blanco Crudo",
        "hex": "#F5F3EF",
        "image": "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 117,
    "departments": [
      "hombre"
    ],
    "infantSegment": null,
    "category": "calzado",
    "subcategory": "calzado",
    "name": "Zapatos Oxford Puntera Recta en Piel Boxcalf",
    "price": 195,
    "originalPrice": 245,
    "rating": 5,
    "reviewsCount": 68,
    "badgeLabel": "Artesanía Pura",
    "tag": "bestseller",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Construcción cosida con horma anatómica. Acabado brillante a mano con ceras naturales de abejas francesas.",
    "sizes": [
      "40",
      "41",
      "42",
      "43",
      "44",
      "45"
    ],
    "colors": [
      {
        "name": "Negro Royale",
        "hex": "#111111",
        "image": "https://images.unsplash.com/photo-1614252369475-531eba835eb1?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1614252369475-531eba835eb1?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 118,
    "departments": [
      "hombre"
    ],
    "infantSegment": null,
    "category": "accesorios",
    "subcategory": "relojes",
    "name": "Reloj Automático 'Heritage Master' Bisel Acero & Zafiro",
    "price": 320,
    "originalPrice": 410,
    "rating": 4.9,
    "reviewsCount": 92,
    "badgeLabel": "Movimiento Calibre",
    "tag": "new",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Reserva de marcha de 42 horas, caja hermética a 100 metros y esfera con índices aplicados pulidos a espejo.",
    "sizes": [
      "41mm"
    ],
    "colors": [
      {
        "name": "Acero y Azul Noche",
        "hex": "#1E2A38",
        "image": "https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 119,
    "departments": [
      "hombre"
    ],
    "infantSegment": null,
    "category": "accesorios",
    "subcategory": "billeteras",
    "name": "Tarjetero de Bolsillo Slim en Cuero Cuoio Florentino",
    "price": 26,
    "originalPrice": 35,
    "rating": 4.9,
    "reviewsCount": 153,
    "badgeLabel": "Ultra Delgado",
    "tag": "bestseller",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Capacidad para 6 tarjetas esenciales y billetes plegados centrales. Perfil imperceptible en el bolsillo del pantalón.",
    "sizes": [
      "10x7 cm"
    ],
    "colors": [
      {
        "name": "Coñac Toscana",
        "hex": "#8A4A28",
        "image": "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 120,
    "departments": [
      "hombre"
    ],
    "infantSegment": null,
    "category": "accesorios",
    "subcategory": "accesorios",
    "name": "Pulsera de Eslabones Rígidos en Plata de Ley 925 & Ónix",
    "price": 44,
    "originalPrice": 58,
    "rating": 4.8,
    "reviewsCount": 67,
    "badgeLabel": "Joyería Fina",
    "tag": "new",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Plata oxidada cepillada con inserción central de gema natural de ónix negro facetado.",
    "sizes": [
      "19 cm",
      "21 cm"
    ],
    "colors": [
      {
        "name": "Plata Antigua & Ónix",
        "hex": "#9E9E9E",
        "image": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 201,
    "departments": [
      "mujer"
    ],
    "infantSegment": null,
    "category": "ropa",
    "subcategory": "vestidos",
    "name": "Vestido Camisero Fluido de Seda Lavada & Lino",
    "price": 78,
    "originalPrice": 95,
    "rating": 5,
    "reviewsCount": 74,
    "badgeLabel": "Nuevo",
    "tag": "new",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Caída ultra suave y libre. Silueta relajada con cinturón regulable a tono y botones nacarados cosidos a mano.",
    "sizes": [
      "XS",
      "S",
      "M",
      "L"
    ],
    "colors": [
      {
        "name": "Marfil Seda",
        "hex": "#E8DFC8",
        "image": "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=800&auto=format&fit=crop"
      },
      {
        "name": "Terracota Cálido",
        "hex": "#C4724C",
        "image": "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 202,
    "departments": [
      "mujer"
    ],
    "infantSegment": null,
    "category": "ropa",
    "subcategory": "vestidos",
    "name": "Vestido Midi Escote Halter en Satén Crema",
    "price": 95,
    "originalPrice": 120,
    "rating": 4.9,
    "reviewsCount": 112,
    "badgeLabel": "Fiesta & Noche",
    "tag": "bestseller",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Corte al bies que acompaña la silueta con delicadeza. Espalda abierta con lazo fluido hasta la cintura.",
    "sizes": [
      "XS",
      "S",
      "M",
      "L"
    ],
    "colors": [
      {
        "name": "Champán Crema",
        "hex": "#F5EFEB",
        "image": "https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 203,
    "departments": [
      "mujer"
    ],
    "infantSegment": null,
    "category": "ropa",
    "subcategory": "trajes",
    "name": "Blazer Sastre Cruzado Femenino en Tono Arena Neutro",
    "price": 115,
    "originalPrice": 145,
    "rating": 4.9,
    "reviewsCount": 105,
    "badgeLabel": "Sastrería Femenina",
    "tag": "bestseller",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Doble botonadura con solapa en pico y pinzas anatómicas diseñadas para silueta femenina. Estructura sofisticada que estiliza sin encorsetar.",
    "sizes": [
      "XS",
      "S",
      "M",
      "L"
    ],
    "colors": [
      {
        "name": "Arena Crudo",
        "hex": "#D8CEBE",
        "image": "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 204,
    "departments": [
      "mujer"
    ],
    "infantSegment": null,
    "category": "ropa",
    "subcategory": "pantalones",
    "name": "Pantalón Fluido Palazzo de Tiro Alto con Pinzas",
    "price": 58,
    "originalPrice": 72,
    "rating": 4.9,
    "reviewsCount": 145,
    "badgeLabel": "Favorito",
    "tag": "bestseller",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Pernera ancha que crea movimiento sublime al caminar. Tejido transpirable de alta densidad que no transparenta.",
    "sizes": [
      "XS",
      "S",
      "M",
      "L"
    ],
    "colors": [
      {
        "name": "Lino Crema",
        "hex": "#EADCC9",
        "image": "https://images.unsplash.com/photo-1551803091-e20673f15770?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1551803091-e20673f15770?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 205,
    "departments": [
      "mujer"
    ],
    "infantSegment": null,
    "category": "accesorios",
    "subcategory": "carteras",
    "name": "Cartera Tote de Cuero Vacuno Estructurado 'Atelier'",
    "price": 125,
    "originalPrice": 155,
    "rating": 5,
    "reviewsCount": 180,
    "badgeLabel": "Piel Artesanal",
    "tag": "bestseller",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Piel de curtido vegetal con herrajes bañados en latón cepillado dorado. Compartimento para laptop y organizadores internos.",
    "sizes": [
      "Única (38x28x14 cm)"
    ],
    "colors": [
      {
        "name": "Caramelo Sienna",
        "hex": "#A0522D",
        "image": "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 206,
    "departments": [
      "mujer"
    ],
    "infantSegment": null,
    "category": "accesorios",
    "subcategory": "carteras",
    "name": "Bolso Bandolera Crossbody de Media Luna en Piel",
    "price": 68,
    "originalPrice": 85,
    "rating": 4.9,
    "reviewsCount": 135,
    "badgeLabel": "Más Vendido",
    "tag": "bestseller",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Silueta minimalista en piel pulida. Asa regulable para llevar al hombro o cruzada como bandolera chic.",
    "sizes": [
      "Única (24x18 cm)"
    ],
    "colors": [
      {
        "name": "Marrón Tostado",
        "hex": "#795548",
        "image": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 207,
    "departments": [
      "mujer"
    ],
    "infantSegment": null,
    "category": "accesorios",
    "subcategory": "collares",
    "name": "Collar Medalla Numismática en Baño de Oro 18K Vermeil",
    "price": 38,
    "originalPrice": 50,
    "rating": 4.9,
    "reviewsCount": 110,
    "badgeLabel": "Joyería Fina",
    "tag": "bestseller",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Colgante circular de inspiración clásica grecorromana con acabado texturizado a mano. Hipoalergénico y libre de níquel.",
    "sizes": [
      "50 cm regulable"
    ],
    "colors": [
      {
        "name": "Oro 18K",
        "hex": "#CBA135",
        "image": "https://images.unsplash.com/photo-1611591475883-997f7ee9c488?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1611591475883-997f7ee9c488?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 208,
    "departments": [
      "mujer"
    ],
    "infantSegment": null,
    "category": "calzado",
    "subcategory": "calzado",
    "name": "Sandalias de Tiras Finas en Cuero Nude con Tacón Bloque",
    "price": 89,
    "originalPrice": 115,
    "rating": 4.8,
    "reviewsCount": 62,
    "badgeLabel": "Confort Chic",
    "tag": "new",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Tacón ergonómico de 5cm y plantilla acolchada con memoria. El complemento ideal para vestidos de lino y eventos.",
    "sizes": [
      "36",
      "37",
      "38",
      "39",
      "40"
    ],
    "colors": [
      {
        "name": "Cuero Nude",
        "hex": "#E3C9B2",
        "image": "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 209,
    "departments": [
      "mujer"
    ],
    "infantSegment": null,
    "category": "fragancias",
    "subcategory": "perfumes",
    "name": "Eau de Parfum 'Santal Nébuleuse' (100ml)",
    "price": 95,
    "originalPrice": 125,
    "rating": 5,
    "reviewsCount": 220,
    "badgeLabel": "Firma Olfativa",
    "tag": "bestseller",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Acorde sedoso de sándalo blanco, flores de iris y bergamota calabresa con una base limpia de almizcle blanco.",
    "sizes": [
      "50 ml",
      "100 ml"
    ],
    "colors": [
      {
        "name": "Frasco Cristal Ámbar",
        "hex": "#EADCC9",
        "image": "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 210,
    "departments": [
      "mujer"
    ],
    "infantSegment": null,
    "category": "accesorios",
    "subcategory": "relojes",
    "name": "Reloj Joya Cuadrado Esfera Nácar & Malla Milanesa",
    "price": 145,
    "originalPrice": 180,
    "rating": 4.9,
    "reviewsCount": 72,
    "badgeLabel": "Edición Joya",
    "tag": "bestseller",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Caja ultrafina de 6mm con esfera genuina de nácar australiano y correa de eslabones milaneses entrelazados.",
    "sizes": [
      "28x32 mm"
    ],
    "colors": [
      {
        "name": "Oro Rosé Nácar",
        "hex": "#E8C5B0",
        "image": "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 211,
    "departments": [
      "mujer"
    ],
    "infantSegment": null,
    "category": "ropa",
    "subcategory": "vestidos",
    "name": "Vestido Lencero de Satén de Seda con Tirantes Espagueti",
    "price": 85,
    "originalPrice": 105,
    "rating": 4.9,
    "reviewsCount": 88,
    "badgeLabel": "Seda Natural",
    "tag": "new",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Corte al bies en satén de seda pura con escote fluido en cascada y espalda sutilmente descubierta.",
    "sizes": [
      "XS",
      "S",
      "M",
      "L"
    ],
    "colors": [
      {
        "name": "Verde Salvia",
        "hex": "#C1CDC0",
        "image": "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 212,
    "departments": [
      "mujer"
    ],
    "infantSegment": null,
    "category": "ropa",
    "subcategory": "vestidos",
    "name": "Caftán Bohemio de Lino Puro con Aberturas Laterales",
    "price": 74,
    "originalPrice": 92,
    "rating": 4.8,
    "reviewsCount": 65,
    "badgeLabel": "Edición Resort",
    "tag": "sale",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Diseño holgado de escote en V con mangas acampanadas tres cuartos y lino lavado de densidad ligera.",
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "colors": [
      {
        "name": "Blanco Cala",
        "hex": "#FFFFFF",
        "image": "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 213,
    "departments": [
      "mujer"
    ],
    "infantSegment": null,
    "category": "ropa",
    "subcategory": "trajes",
    "name": "Traje Femenino Chaqueta Entallada & Pantalón Crema",
    "price": 155,
    "originalPrice": 195,
    "rating": 5,
    "reviewsCount": 94,
    "badgeLabel": "Sastrería Dama",
    "tag": "bestseller",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Conjunto dos piezas sartorial para mujer con solapa redondeada y pantalón recto de pinzas refinadas.",
    "sizes": [
      "XS",
      "S",
      "M",
      "L"
    ],
    "colors": [
      {
        "name": "Crema Vainilla",
        "hex": "#F5F0E6",
        "image": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 214,
    "departments": [
      "mujer"
    ],
    "infantSegment": null,
    "category": "ropa",
    "subcategory": "trajes",
    "name": "Trench Coat Fluido de Algodón Cepillado con Cinturón",
    "price": 165,
    "originalPrice": 210,
    "rating": 4.9,
    "reviewsCount": 81,
    "badgeLabel": "Icono Atemporal",
    "tag": "new",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Gabardina clásica desestructurada con botones carey, canesú trasero ventilado y forro de satén suave.",
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "colors": [
      {
        "name": "Beige Miel",
        "hex": "#D2B48C",
        "image": "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 215,
    "departments": [
      "mujer"
    ],
    "infantSegment": null,
    "category": "ropa",
    "subcategory": "pantalones",
    "name": "Pantalón Sartorial Recto de Lino y Seda Cruda",
    "price": 64,
    "originalPrice": 80,
    "rating": 4.8,
    "reviewsCount": 77,
    "badgeLabel": "Corte Puro",
    "tag": "bestseller",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Tiro medio con pretina limpia sin trabillas. Caída vertical con pliegues planchados al centro.",
    "sizes": [
      "XS",
      "S",
      "M",
      "L"
    ],
    "colors": [
      {
        "name": "Piedra Claro",
        "hex": "#DDD5CA",
        "image": "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 216,
    "departments": [
      "mujer"
    ],
    "infantSegment": null,
    "category": "accesorios",
    "subcategory": "carteras",
    "name": "Clutch Estructurado en Piel Grabada con Cierre Dorado",
    "price": 82,
    "originalPrice": 105,
    "rating": 4.9,
    "reviewsCount": 59,
    "badgeLabel": "Bolso Gala",
    "tag": "bestseller",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Caja rígida forrada en piel saffiano con broche geométrico en baño de oro de 24 quilates.",
    "sizes": [
      "22x12 cm"
    ],
    "colors": [
      {
        "name": "Marfil & Oro",
        "hex": "#FFF8DC",
        "image": "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 217,
    "departments": [
      "mujer"
    ],
    "infantSegment": null,
    "category": "accesorios",
    "subcategory": "collares",
    "name": "Pendientes de Aro Esculpidos con Baño de Oro 18K",
    "price": 42,
    "originalPrice": 55,
    "rating": 5,
    "reviewsCount": 124,
    "badgeLabel": "Joyería Dama",
    "tag": "bestseller",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Diseño orgánico con superficie martillada que refleja destellos dorados con sutileza. Peso pluma ultraligero.",
    "sizes": [
      "25 mm"
    ],
    "colors": [
      {
        "name": "Oro 18K Martillado",
        "hex": "#DAA520",
        "image": "https://images.unsplash.com/photo-1630019852942-f89202989a59?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1630019852942-f89202989a59?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 218,
    "departments": [
      "mujer"
    ],
    "infantSegment": null,
    "category": "accesorios",
    "subcategory": "collares",
    "name": "Pulsera Rígida Minimalista en Oro 18K & Circonita",
    "price": 52,
    "originalPrice": 68,
    "rating": 4.8,
    "reviewsCount": 91,
    "badgeLabel": "Fina Elegancia",
    "tag": "new",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Brazalete con bisagra oculta y microcirconitas engarzadas en garra invisible. Diseño para llevar en solitario o apilado.",
    "sizes": [
      "Ajuste Fino 17 cm"
    ],
    "colors": [
      {
        "name": "Oro 18K Amarillo",
        "hex": "#FFD700",
        "image": "https://images.unsplash.com/photo-1611591475883-997f7ee9c488?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1611591475883-997f7ee9c488?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 219,
    "departments": [
      "mujer"
    ],
    "infantSegment": null,
    "category": "calzado",
    "subcategory": "calzado",
    "name": "Mules de Piel Nappa con Tacón Escultural de 6cm",
    "price": 98,
    "originalPrice": 125,
    "rating": 4.9,
    "reviewsCount": 84,
    "badgeLabel": "Tendencia",
    "tag": "bestseller",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Puntera cuadrada con pala ancha que sujeta el empeine. Tacón geométrico lacado y plantilla acolchada.",
    "sizes": [
      "36",
      "37",
      "38",
      "39",
      "40"
    ],
    "colors": [
      {
        "name": "Cuero Miel",
        "hex": "#C68E56",
        "image": "https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 220,
    "departments": [
      "mujer"
    ],
    "infantSegment": null,
    "category": "accesorios",
    "subcategory": "relojes",
    "name": "Reloj Minimalista Caja Ovalada Correa Piel Suave",
    "price": 160,
    "originalPrice": 200,
    "rating": 4.9,
    "reviewsCount": 76,
    "badgeLabel": "Relojería Fina",
    "tag": "new",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Esfera blanca satinada limpia sin números con agujas doradas tipo espada y correa de becerro italiano beige.",
    "sizes": [
      "26 mm"
    ],
    "colors": [
      {
        "name": "Caja Oro & Piel Crema",
        "hex": "#EAD6C0",
        "image": "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 301,
    "departments": [
      "infantil"
    ],
    "infantSegment": "bebes",
    "category": "ropa",
    "subcategory": "conjuntos",
    "name": "Pelele de Lino Orgánico & Algodón con Botones Madera",
    "price": 28,
    "originalPrice": 36,
    "rating": 5,
    "reviewsCount": 56,
    "badgeLabel": "100% Orgánico",
    "tag": "bestseller",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Tejido hipoalergénico ultra suave prelavado para proteger la piel sensible del bebé. Corchetes inferiores para cambio de pañal fácil.",
    "sizes": [
      "0-3m",
      "3-6m",
      "6-12m",
      "12-18m"
    ],
    "colors": [
      {
        "name": "Arena Natural",
        "hex": "#EDE4D8",
        "image": "https://images.unsplash.com/photo-1522771930-78848d9293e8?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1522771930-78848d9293e8?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 302,
    "departments": [
      "infantil"
    ],
    "infantSegment": "bebes",
    "category": "calzado",
    "subcategory": "calzado",
    "name": "Patucos Primeros Pasos en Cuero de Curtido Vegetal",
    "price": 24,
    "originalPrice": 32,
    "rating": 4.9,
    "reviewsCount": 43,
    "badgeLabel": "Suela Flexible",
    "tag": "new",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Piel ecológica transpirable con elástico al tobillo. Respeta el desarrollo natural del pie del bebé sin forzar el puente.",
    "sizes": [
      "0-6m",
      "6-12m",
      "12-18m"
    ],
    "colors": [
      {
        "name": "Caramelo Miel",
        "hex": "#C79C6E",
        "image": "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 303,
    "departments": [
      "infantil"
    ],
    "infantSegment": "ninos",
    "category": "ropa",
    "subcategory": "camisas",
    "name": "Camisa Cuello Mao en Lino Puro para Niño",
    "price": 35,
    "originalPrice": 45,
    "rating": 4.9,
    "reviewsCount": 67,
    "badgeLabel": "Ceremonia & Diario",
    "tag": "bestseller",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Corte clásico fresco con tapeta semi-abierta y botones de nácar natural. Ideal para eventos familiares o días soleados.",
    "sizes": [
      "2-3a",
      "4-5a",
      "6-7a",
      "8-9a"
    ],
    "colors": [
      {
        "name": "Blanco Marfil",
        "hex": "#FAF8F5",
        "image": "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 304,
    "departments": [
      "infantil"
    ],
    "infantSegment": "ninos",
    "category": "ropa",
    "subcategory": "pantalones",
    "name": "Bermuda Sastre de Lino con Cintura Ajustable para Niño",
    "price": 29,
    "originalPrice": 38,
    "rating": 4.8,
    "reviewsCount": 51,
    "badgeLabel": "Ajuste Interior",
    "tag": "bestseller",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Cinturilla elástica con botones internos para adaptarse al crecimiento. Tejido ligero y resistente a juegos activos.",
    "sizes": [
      "2-3a",
      "4-5a",
      "6-7a",
      "8-9a"
    ],
    "colors": [
      {
        "name": "Arena Tostada",
        "hex": "#D6C7B2",
        "image": "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 305,
    "departments": [
      "infantil"
    ],
    "infantSegment": "ninas",
    "category": "ropa",
    "subcategory": "vestidos",
    "name": "Vestido Niña en Lino con Vuelo & Lazos en Hombro",
    "price": 42,
    "originalPrice": 55,
    "rating": 5,
    "reviewsCount": 78,
    "badgeLabel": "Favorito Niña",
    "tag": "bestseller",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Confección artesanal con doble forro de gasa de algodón. Lazos ajustables en los tirantes que crecen con la niña.",
    "sizes": [
      "2-3a",
      "4-5a",
      "6-7a",
      "8-9a"
    ],
    "colors": [
      {
        "name": "Rosa Empolvado",
        "hex": "#E8C8C4",
        "image": "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 306,
    "departments": [
      "infantil"
    ],
    "infantSegment": "ninas",
    "category": "calzado",
    "subcategory": "calzado",
    "name": "Bailarinas Mary Jane en Piel Suave con Hebilla",
    "price": 36,
    "originalPrice": 48,
    "rating": 4.9,
    "reviewsCount": 39,
    "badgeLabel": "Piel Blanda",
    "tag": "new",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Plantilla antibacteriana con acolchado en talón para evitar rozaduras. Suela de goma antideslizante flexible.",
    "sizes": [
      "24",
      "26",
      "28",
      "30",
      "32"
    ],
    "colors": [
      {
        "name": "Nude Marfil",
        "hex": "#EFE5D8",
        "image": "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 307,
    "departments": [
      "infantil"
    ],
    "infantSegment": "bebes",
    "category": "accesorios",
    "subcategory": "accesorios",
    "name": "Manta Arrullo Tejida en Punto Bobo Algodón Orgánico",
    "price": 32,
    "originalPrice": 42,
    "rating": 5,
    "reviewsCount": 89,
    "badgeLabel": "Regalo Ideal",
    "tag": "bestseller",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Medidas 90x90 cm. Transpirable, cálida y de tacto nube, certificada GOTS para envolver con serenidad al recién nacido.",
    "sizes": [
      "90x90 cm"
    ],
    "colors": [
      {
        "name": "Avena Crema",
        "hex": "#EDE6DA",
        "image": "https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 308,
    "departments": [
      "infantil"
    ],
    "infantSegment": "bebes",
    "category": "ropa",
    "subcategory": "conjuntos",
    "name": "Ranita con Tirantes Cruzados en Muselina de Algodón",
    "price": 22,
    "originalPrice": 28,
    "rating": 4.8,
    "reviewsCount": 34,
    "badgeLabel": "Suavidad Pura",
    "tag": "new",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Doble capa de gasa arrugada de algodón 100% que no necesita plancha. Elásticos suaves en piernas para máxima holgura.",
    "sizes": [
      "0-3m",
      "3-6m",
      "6-12m"
    ],
    "colors": [
      {
        "name": "Blanco Crudo",
        "hex": "#F7F5F0",
        "image": "https://images.unsplash.com/photo-1522771930-78848d9293e8?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1522771930-78848d9293e8?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 309,
    "departments": [
      "infantil"
    ],
    "infantSegment": "bebes",
    "category": "ropa",
    "subcategory": "conjuntos",
    "name": "Peto en Piqué de Algodón con Bolsillo Frontal",
    "price": 26,
    "originalPrice": 34,
    "rating": 4.9,
    "reviewsCount": 41,
    "badgeLabel": "Clásico Bebé",
    "tag": "bestseller",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Tirantes regulables con dos posiciones de botón. Tejido transpirable de panal de abeja fino.",
    "sizes": [
      "3-6m",
      "6-12m",
      "12-18m"
    ],
    "colors": [
      {
        "name": "Celeste Empolvado",
        "hex": "#D0DDE5",
        "image": "https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 310,
    "departments": [
      "infantil"
    ],
    "infantSegment": "ninas",
    "category": "ropa",
    "subcategory": "vestidos",
    "name": "Vestido Nido de Abeja Bordado a Mano en Algodón",
    "price": 46,
    "originalPrice": 58,
    "rating": 5,
    "reviewsCount": 63,
    "badgeLabel": "Bordado Artesano",
    "tag": "bestseller",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Puntadas smock tradicionales en el pecho con hilos a contraste y cuello redondo con puntilla francesa de valenciennes.",
    "sizes": [
      "2-3a",
      "4-5a",
      "6-7a",
      "8-9a"
    ],
    "colors": [
      {
        "name": "Blanco & Rosa",
        "hex": "#FFF0F5",
        "image": "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 311,
    "departments": [
      "infantil"
    ],
    "infantSegment": "ninas",
    "category": "ropa",
    "subcategory": "conjuntos",
    "name": "Blusa Cuello Volante & Falda Pantalón Lino Niña",
    "price": 38,
    "originalPrice": 48,
    "rating": 4.8,
    "reviewsCount": 47,
    "badgeLabel": "Comodidad Niña",
    "tag": "new",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Conjunto dos piezas: blusita sin mangas con volante en sisa y falda pantalón con goma en cintura que permite libertad de movimiento.",
    "sizes": [
      "3-4a",
      "5-6a",
      "7-8a"
    ],
    "colors": [
      {
        "name": "Arena & Fresas",
        "hex": "#F3ECE1",
        "image": "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 312,
    "departments": [
      "infantil"
    ],
    "infantSegment": "ninas",
    "category": "calzado",
    "subcategory": "calzado",
    "name": "Sandalias de Piel con Tiras Cruzadas para Niña",
    "price": 34,
    "originalPrice": 44,
    "rating": 4.9,
    "reviewsCount": 38,
    "badgeLabel": "Suela Ergonómica",
    "tag": "sale",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Piel natural suave que se adapta sin rozar. Plantilla de corcho y látex con soporte de arco.",
    "sizes": [
      "26",
      "28",
      "30",
      "32",
      "34"
    ],
    "colors": [
      {
        "name": "Cuero Dorado Suave",
        "hex": "#E8D8B8",
        "image": "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 313,
    "departments": [
      "infantil"
    ],
    "infantSegment": "ninos",
    "category": "ropa",
    "subcategory": "camisas",
    "name": "Guayabera Infantil en Lino Blanco con Alforzas",
    "price": 36,
    "originalPrice": 46,
    "rating": 4.9,
    "reviewsCount": 52,
    "badgeLabel": "Ceremonia",
    "tag": "bestseller",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Cuatro bolsillos frontales y alforzado artesanal fino. Confección fresca y señorial para niños en ocasiones especiales.",
    "sizes": [
      "3-4a",
      "5-6a",
      "7-8a",
      "9-10a"
    ],
    "colors": [
      {
        "name": "Blanco Puro",
        "hex": "#FFFFFF",
        "image": "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 314,
    "departments": [
      "infantil"
    ],
    "infantSegment": "ninos",
    "category": "ropa",
    "subcategory": "pantalones",
    "name": "Pantalón Chino Recto en Algodón Lavado para Niño",
    "price": 32,
    "originalPrice": 40,
    "rating": 4.8,
    "reviewsCount": 44,
    "badgeLabel": "Resistente & Suave",
    "tag": "new",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Sarga elástica resistente al desgaste con botón y cremallera reforzados más elástico de ajuste interior.",
    "sizes": [
      "3-4a",
      "5-6a",
      "7-8a",
      "9-10a"
    ],
    "colors": [
      {
        "name": "Azul Marino",
        "hex": "#223A5E",
        "image": "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 315,
    "departments": [
      "infantil"
    ],
    "infantSegment": "ninos",
    "category": "calzado",
    "subcategory": "calzado",
    "name": "Mocasines Infantiles en Ante con Pespuntes Artesanales",
    "price": 39,
    "originalPrice": 50,
    "rating": 5,
    "reviewsCount": 47,
    "badgeLabel": "Hecho a Mano",
    "tag": "bestseller",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Piel de ante suave no rígida con suela de tacos de goma que ofrece agarre y seguridad al caminar.",
    "sizes": [
      "27",
      "29",
      "31",
      "33",
      "35"
    ],
    "colors": [
      {
        "name": "Gris Topo",
        "hex": "#8A847C",
        "image": "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": 316,
    "departments": [
      "infantil"
    ],
    "infantSegment": "bebes",
    "category": "accesorios",
    "subcategory": "accesorios",
    "name": "Capota & Patucos en Punto Suave Primera Puesta",
    "price": 25,
    "originalPrice": 32,
    "rating": 5,
    "reviewsCount": 71,
    "badgeLabel": "Primera Puesta",
    "tag": "new",
    "isUnisex": false,
    "isDemoData": true,
    "description": "Set de dos piezas en algodón dralón hipoalergénico con cintas de raso para atar suavemente bajo la barbilla.",
    "sizes": [
      "0-1m",
      "1-3m"
    ],
    "colors": [
      {
        "name": "Crudo Nieve",
        "hex": "#FAF6F0",
        "image": "https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=800&auto=format&fit=crop"
      }
    ],
    "image": "https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=800&auto=format&fit=crop"
  }
];

// =========================================================================
// 1-BIS. CAPA DE MEDIOS: CORRECCIÓN Y AUDITORÍA DE FOTOGRAFÍA
// Toda la fotografía mal asignada se corrige AQUÍ, en una sola línea por pieza.
// No hace falta tocar el array PRODUCTS.
// =========================================================================

const UNSPLASH_BASE = "https://images.unsplash.com/";
const UNSPLASH_PARAMS = "?q=80&w=800&auto=format&fit=crop";
const unsplash = (id) => UNSPLASH_BASE + id + UNSPLASH_PARAMS;

/**
 * CORRECCIONES DE FOTOGRAFÍA
 * Motivo de cada override documentado al lado. Para cambiar cualquier foto,
 * busca el ID de Unsplash que quieras y sustitúyelo aquí.
 *   { <idProducto>: { image: "photo-xxxx", colors: { 0: "photo-xxxx", 1: "..." } } }
 */
const MEDIA_OVERRIDES = {
  // ---------------------------------------------------------------------
  // HOMBRE
  // ---------------------------------------------------------------------
  // Repetía exactamente la foto del traje 101 en la misma grilla.
  112: { image: "photo-1507003211169-0a1dd7228f2d", colors: { 0: "photo-1507003211169-0a1dd7228f2d" } },

  // DUPLICADO: la camisa 113 usaba la misma foto que la camisa 103.
  113: { image: "photo-1622450180332-3da1126f10a4",   // "hombre con camisa de vestir azul y pantalones negros"
         colors: { 0: "photo-1622450180332-3da1126f10a4" } },

  // DUPLICADO: el Pantalón Gurkha (115) usaba la misma foto que el Pantalón
  // Sartorial (105). Ahora cada uno tiene su propio bodegón sartorial.
  115: { image: "photo-1604822106141-d9dccd171fad",   // "hombre con chaqueta de traje gris y pantalones de vestir negros"
         colors: { 0: "photo-1604822106141-d9dccd171fad" } },

  // DUPLICADO: el Collar Figaró (111) y la Pulsera de Eslabones (120)
  // compartían una única foto de joyería. Separados en collar y pulsera reales.
  111: { image: "photo-1569397288884-4d43d6738fbd",   // "collar colgante de color dorado"
         colors: { 0: "photo-1569397288884-4d43d6738fbd" } },
  120: { image: "photo-1676120963306-8969fa6a810e",   // "un brazalete de plata con un corazón"
         colors: { 0: "photo-1676120963306-8969fa6a810e" } },

  // ---------------------------------------------------------------------
  // MUJER
  // ---------------------------------------------------------------------
  // ENLACE ROTO (404): el "Collar Medalla Numismática" no cargaba. Además su
  // foto era la misma que la de la Pulsera Rígida (218), así que se separan.
  // DUPLICADO: la SEGUNDA variante de color del Vestido Camisero (201) usaba la
  // misma foto que el Vestido Lencero (211). Se le da la suya propia; la foto
  // principal del 201 ya era única y se conserva.
  201: { colors: { 1: "photo-1728646998199-127b357a464d" } },   // "una mujer con camisa blanca"
  207: { image: "photo-1611591437281-460bfbe1220a",   // "collar de cuentas de oro y plata"
         colors: { 0: "photo-1611591437281-460bfbe1220a" } },
  218: { image: "photo-1717605383946-96c6884c36b4",   // "una pulsera de oro con cuatro piedras de colores"
         colors: { 0: "photo-1717605383946-96c6884c36b4" } },

  // ---------------------------------------------------------------------
  // INFANTIL (301-316) — FOTOGRAFÍA ÚNICA POR PIEZA
  // Las 16 fotos fueron verificadas una a una contra el buscador público de
  // Unsplash (existen, son de licencia libre y NO son de Unsplash+). Al lado
  // de cada una va la descripción real del autor, para que puedas comprobar
  // de un vistazo que la imagen corresponde a la prenda.
  // ---------------------------------------------------------------------

  // ---- Bebés (0-18m) --------------------------------------------------
  301: { image: "photo-1622290291720-ac961c43ee30",   // "mameluco blanco para bebé y mameluco con estampado de oso"
         colors: { 0: "photo-1622290291720-ac961c43ee30" } },
  302: { image: "photo-1517236703105-9ec38fec32a3",   // "dos personas sosteniendo un par de zapatos de bebé"
         colors: { 0: "photo-1517236703105-9ec38fec32a3" } },
  307: { image: "photo-1560859259-fcf2b952aed8",      // "lote de ropa de colores variados" (textil / arrullo)
         colors: { 0: "photo-1560859259-fcf2b952aed8" } },
  308: { image: "photo-1622290319146-7b63df48a635",   // "mono de bebé blanco y azul"
         colors: { 0: "photo-1622290319146-7b63df48a635" } },
  309: { image: "photo-1569974641446-22542de88536",   // "mamelucos de tres colores variados para bebés"
         colors: { 0: "photo-1569974641446-22542de88536" } },
  316: { image: "photo-1542355581-caf7454785ca",      // "cinco pares de calcetines prendidos en el tendedero"
         colors: { 0: "photo-1542355581-caf7454785ca" } },

  // ---- Niñas (2-9a) ---------------------------------------------------
  305: { image: "photo-1684244160171-97f5dac39204",   // "un vestido blanco colgado junto a un par de zapatos"
         colors: { 0: "photo-1684244160171-97f5dac39204" } },
  306: { image: "photo-1513091250092-b06c2b7981bc",   // "par de zapatos de punto rosa para bebé en banco"
         colors: { 0: "photo-1513091250092-b06c2b7981bc" } },
  310: { image: "photo-1560506840-ec148e82a604",      // "vestidos de manga larga de colores variados"
         colors: { 0: "photo-1560506840-ec148e82a604" } },
  311: { image: "photo-1766918780914-e19d9de76d85",   // "ropa de bebé colgada en un perchero con zapatos"
         colors: { 0: "photo-1766918780914-e19d9de76d85" } },
  312: { image: "photo-1497319892902-e0a47680bb6b",   // "zapatos rosas en banco de madera"
         colors: { 0: "photo-1497319892902-e0a47680bb6b" } },

  // ---- Niños (2-9a) ---------------------------------------------------
  303: { image: "photo-1622290291165-d341f1938b8a",   // "camiseta blanca con cuello redondo"
         colors: { 0: "photo-1622290291165-d341f1938b8a" } },
  304: { image: "photo-1622218286192-95f6a20083c7",   // "ropa colgada en la percha"
         colors: { 0: "photo-1622218286192-95f6a20083c7" } },
  313: { image: "photo-1622290291468-a28f7a7dc6a8",   // "camiseta blanca de lino, cuello redondo"
         colors: { 0: "photo-1622290291468-a28f7a7dc6a8" } },
  314: { image: "photo-1616666428759-679a7d578307",   // "prenda clara doblada junto a peluche"
         colors: { 0: "photo-1616666428759-679a7d578307" } },
  315: { image: "photo-1438962136829-452260720431",   // "zapatos de cuna negros sostenidos en la mano"
         colors: { 0: "photo-1438962136829-452260720431" } }
};

/**
 * Portadas verificadas para el héroe, el lookbook y las tarjetas de inicio.
 * Se aplican sobre DEPARTMENT_CONFIG para que la portada nunca quede en blanco.
 */
const COVER_OVERRIDES = {
  infantil: {
    heroBg: "photo-1522771930-78848d9293e8",     // "asientos para bebés en tela blanca"
    lookImage: "photo-1635874714425-c342060a4c58" // "cesta de regalo para bebés con su contenido"
  }
};

// Imagen de respaldo (SVG embebido): si una URL externa cae, nunca se ve el icono roto.
const FALLBACK_IMG =
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000">' +
    '<rect width="100%" height="100%" fill="#F4EFEA"/>' +
    '<text x="50%" y="49%" text-anchor="middle" fill="#B38E58" ' +
    'font-family="Georgia,serif" font-size="46" letter-spacing="8">AURA</text>' +
    '<text x="50%" y="55%" text-anchor="middle" fill="#948B82" ' +
    'font-family="Helvetica,Arial,sans-serif" font-size="17" letter-spacing="4">STUDIO</text></svg>'
  );

/**
 * Normaliza CUALQUIER URL de Unsplash a la estructura limpia y estable:
 *   https://images.unsplash.com/photo-XXXX?q=80&w=800&auto=format&fit=crop
 * Los parámetros heredados (ixid, ixlib, fm, tokens de sesión caducados) son una
 * causa habitual de que una foto se quede en blanco al recargar: se eliminan todos.
 */
function normalizeUnsplashUrl(url, width = 800) {
  if (typeof url !== "string" || url.indexOf("unsplash.com") === -1) return url;
  const id = (url.match(/(photo-[0-9a-zA-Z_-]+)/) || [])[1];
  if (!id) return url;
  return UNSPLASH_BASE + id + "?q=80&w=" + width + "&auto=format&fit=crop";
}

function applyMediaOverrides() {
  // 1. Correcciones explícitas de fotografía
  Object.keys(MEDIA_OVERRIDES).forEach((key) => {
    const prod = PRODUCTS.find((p) => p.id === Number(key));
    if (!prod) return;
    const ov = MEDIA_OVERRIDES[key];
    if (ov.image) prod.image = unsplash(ov.image);
    if (ov.colors) {
      Object.keys(ov.colors).forEach((i) => {
        if (prod.colors[i]) prod.colors[i].image = unsplash(ov.colors[i]);
      });
    }
  });

  // 2. Normalización de TODO el catálogo a la estructura limpia
  PRODUCTS.forEach((p) => {
    p.image = normalizeUnsplashUrl(p.image, 800);
    p.colors.forEach((c) => { c.image = normalizeUnsplashUrl(c.image || p.image, 800); });
  });

  // 3. Portadas de departamento (héroe, lookbook)
  Object.keys(COVER_OVERRIDES).forEach((dept) => {
    const cfg = DEPARTMENT_CONFIG[dept];
    if (!cfg) return;
    const ov = COVER_OVERRIDES[dept];
    if (ov.heroBg) {
      cfg.heroBg = "linear-gradient(180deg, rgba(23, 21, 19, 0.25) 0%, rgba(23, 21, 19, 0.78) 100%), url('" +
        UNSPLASH_BASE + ov.heroBg + "?q=80&w=1920&auto=format&fit=crop')";
    }
    if (ov.lookImage) cfg.lookImage = normalizeUnsplashUrl(UNSPLASH_BASE + ov.lookImage, 1200);
  });
  Object.keys(DEPARTMENT_CONFIG).forEach((k) => {
    const cfg = DEPARTMENT_CONFIG[k];
    if (cfg.lookImage) cfg.lookImage = normalizeUnsplashUrl(cfg.lookImage, 1200);
  });
}

/**
 * AUDITORÍA AUTOMÁTICA DE INTEGRIDAD DEL CATÁLOGO.
 * Verifica en consola: cruces de fotografía entre departamentos (el error que
 * mete prendas de mujer en hombre), fotos repetidas, subcategorías huérfanas,
 * precios fuera del rango del deslizador y productos sin talla o color.
 * Devuelve el informe para poder auditarlo también desde la consola: auditCatalog()
 */
function auditCatalog(verbose = true) {
  const report = { crucesDeDepartamento: [], fotosRepetidas: [], subcatSinFiltro: [], preciosFueraDeRango: [], datosIncompletos: [] };
  const byImage = new Map();
  const shortId = (u) => (String(u).match(/photo-[0-9a-zA-Z_-]+/) || [u])[0];

  PRODUCTS.forEach((p) => {
    const imgs = new Set([p.image].concat(p.colors.map((c) => c.image)).filter(Boolean).map(shortId));
    imgs.forEach((img) => {
      if (!byImage.has(img)) byImage.set(img, []);
      byImage.get(img).push({ id: p.id, dept: p.departments[0] });
    });
    if (!p.sizes || !p.sizes.length || !p.colors || !p.colors.length) report.datosIncompletos.push(p.id);
    if (p.price > CATALOG_MAX_PRICE) report.preciosFueraDeRango.push(p.id);
    const cfg = DEPARTMENT_CONFIG[p.departments[0]];
    if (cfg && !cfg.categories.some((c) => c.id === p.subcategory)) {
      report.subcatSinFiltro.push(p.id + " → " + p.subcategory);
    }
  });

  byImage.forEach((users, img) => {
    const depts = new Set(users.map((u) => u.dept));
    if (depts.size > 1) report.crucesDeDepartamento.push(img + " → " + users.map((u) => u.dept + ":" + u.id).join(", "));
    else if (users.length > 1) report.fotosRepetidas.push(img + " → " + users.map((u) => u.id).join(", "));
  });

  // Comprobación específica: fotografía ÚNICA en todo el universo infantil.
  const infantiles = PRODUCTS.filter((p) => p.departments[0] === "infantil");
  const infantilImgs = infantiles.map((p) => shortId(p.image));
  report.infantilUnico = new Set(infantilImgs).size === infantilImgs.length;
  report.infantilTotal = infantiles.length;

  // Comprobación de estructura de URL limpia y estable.
  PRODUCTS.forEach((p) => {
    const urls = [p.image].concat(p.colors.map((c) => c.image));
    urls.forEach((u) => {
      if (String(u).indexOf("unsplash.com") !== -1 &&
          !/^https:\/\/images\.unsplash\.com\/photo-[0-9a-zA-Z_-]+\?q=80&w=\d+&auto=format&fit=crop$/.test(u)) {
        report.urlsNoNormalizadas = report.urlsNoNormalizadas || [];
        report.urlsNoNormalizadas.push(p.id + " → " + u);
      }
    });
  });

  if (verbose && typeof console !== "undefined") {
    const ok = report.crucesDeDepartamento.length === 0 && report.subcatSinFiltro.length === 0 &&
      report.preciosFueraDeRango.length === 0 && report.datosIncompletos.length === 0 &&
      report.infantilUnico;
    console.log("%cAURA STUDIO · Auditoría de catálogo", "font-weight:700");
    console.log("Piezas totales:", PRODUCTS.length, "| Precio máx. detectado:", CATALOG_MAX_PRICE);
    console.log(report.infantilUnico
      ? "✔ Infantil: las " + report.infantilTotal + " piezas tienen fotografía ÚNICA."
      : "✖ Infantil: hay fotos repetidas entre piezas.");
    console.log((report.urlsNoNormalizadas || []).length === 0
      ? "✔ Todas las URLs siguen la estructura limpia ?q=80&w=800&auto=format&fit=crop"
      : "✖ URLs sin normalizar:", report.urlsNoNormalizadas || "");
    console.log(ok ? "✔ Sin cruces de departamento ni errores de estructura."
                   : "✖ Revisar incidencias:", report.crucesDeDepartamento.length ? report : "");
    if (report.fotosRepetidas.length) {
      console.info("ℹ Fotos reutilizadas DENTRO del mismo departamento (no es un error de género, " +
        "pero puedes darles foto propia desde MEDIA_OVERRIDES):", report.fotosRepetidas);
    }
  }
  return report;
}

// =========================================================================
// 2. CONFIGURACIÓN DEPARTAMENTAL & "EL LOOK COMPLETO"
// Cada departamento tiene su propia portada, lookbook interactivo y hotspots
// =========================================================================

const DEPARTMENT_CONFIG = {
  hombre: {
    name: "Hombre",
    heroTitle: "Sastrería Serena & Cortes Nobles",
    heroSubtitle: "Piezas contemporáneas elaboradas en lino europeo, sedas transpirables y accesorios en cuero artesanal para el guardarropa masculino.",
    heroBadge: "COLECCIÓN CABALLERO 2026",
    heroBg: "linear-gradient(180deg, rgba(23, 21, 19, 0.25) 0%, rgba(23, 21, 19, 0.78) 100%), url('https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1920&auto=format&fit=crop')",
    lookTitle: "El Look Completo: Sastrería de Lino & Cronógrafo",
    lookDesc: "Estilismo sobrio de sastrería desestructurada en lino crudo, combinado con nuestro cronógrafo suizo y extracto de tabaco ahumado.",
    lookImage: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop",
    lookHotspots: [
      { top: "38%", left: "48%", productId: 101, label: "Traje Dos Piezas en Lino" },
      { top: "68%", left: "75%", productId: 108, label: "Reloj Cronógrafo Suizo" },
      { top: "25%", left: "20%", productId: 110, label: "Extrait Oud & Tabac" }
    ],
    categories: [
      { id: "all", label: "Toda la Colección" },
      { id: "trajes", label: "Trajes & Sastrería" },
      { id: "camisas", label: "Camisas & Básicos" },
      { id: "pantalones", label: "Pantalones Sastre" },
      { id: "calzado", label: "Calzado Artesanal" },
      { id: "relojes", label: "Relojería Fina" },
      { id: "billeteras", label: "Marroquinería" },
      { id: "accesorios", label: "Joyería & Accesorios" },
      { id: "perfumes", label: "Fragancias de Autor" }
    ]
  },
  mujer: {
    name: "Mujer",
    heroTitle: "Siluetas Fluidas & Caídas Atemporales",
    heroSubtitle: "Prendas que acarician el cuerpo con soltura: vestidos de seda lavada, blazers de corte limpio, marroquinería y joyería en oro 18K.",
    heroBadge: "COLECCIÓN DAMA 2026",
    heroBg: "linear-gradient(180deg, rgba(23, 21, 19, 0.25) 0%, rgba(23, 21, 19, 0.78) 100%), url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1920&auto=format&fit=crop')",
    lookTitle: "El Look Completo: Seda Lavada & Bolso Atelier",
    lookDesc: "Armonía entre texturas ligeras y accesorios de presencia: vestido camisero en seda, bolso estructurado en cuero vacuno y collar en oro 18K.",
    lookImage: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop",
    lookHotspots: [
      { top: "35%", left: "50%", productId: 201, label: "Vestido Camisero de Seda" },
      { top: "62%", left: "28%", productId: 205, label: "Cartera Tote Atelier" },
      { top: "22%", left: "48%", productId: 207, label: "Collar Medalla Oro 18K" }
    ],
    categories: [
      { id: "all", label: "Toda la Colección" },
      { id: "vestidos", label: "Vestidos & Caídas" },
      { id: "trajes", label: "Blazers & Sastrería" },
      { id: "pantalones", label: "Pantalones Palazzo" },
      { id: "carteras", label: "Carteras & Bolsos" },
      { id: "calzado", label: "Calzado Elegante" },
      { id: "collares", label: "Joyería Fina" },
      { id: "relojes", label: "Relojería Fina" },
      { id: "perfumes", label: "Perfumería de Autor" }
    ]
  },
  infantil: {
    name: "Infantil",
    heroTitle: "Universo Infantil: Pureza & Confort Consciente",
    heroSubtitle: "Diseñado para la piel delicada: prendas en lino orgánico certificado, algodones puros y calzado respetuoso para bebés, niñas y niños.",
    heroBadge: "LÍNEA AURA PETIT 2026",
    heroBg: "linear-gradient(180deg, rgba(23, 21, 19, 0.25) 0%, rgba(23, 21, 19, 0.75) 100%), url('https://images.unsplash.com/photo-1522771930-78848d9293e8?q=80&w=1920&auto=format&fit=crop')",
    lookTitle: "El Look Completo Petit: Pelele de Lino & Patucos Suaves",
    lookDesc: "La ternura del diseño natural: pelele con botones de madera, patucos ergonómicos de cuero suave y manta arrullo en algodón orgánico.",
    lookImage: "https://images.unsplash.com/photo-1522771930-78848d9293e8?q=80&w=1200&auto=format&fit=crop",
    lookHotspots: [
      { top: "45%", left: "52%", productId: 301, label: "Pelele de Lino Orgánico" },
      { top: "78%", left: "48%", productId: 302, label: "Patucos Primeros Pasos" },
      { top: "25%", left: "25%", productId: 307, label: "Manta Arrullo Algodón" }
    ],
    segments: [
      { id: "all", label: "Todo Infantil" },
      { id: "bebes", label: "Bebés (0-18m)" },
      { id: "ninas", label: "Niñas (2-9a)" },
      { id: "ninos", label: "Niños (2-9a)" }
    ],
    categories: [
      { id: "all", label: "Todas las Prendas" },
      { id: "conjuntos", label: "Peleles & Monos" },
      { id: "vestidos", label: "Vestidos Niña" },
      { id: "camisas", label: "Camisas Lino Niño" },
      { id: "pantalones", label: "Bermudas & Pantalones" },
      { id: "calzado", label: "Calzado Respetuoso" },
      { id: "accesorios", label: "Mantas & Cuidados" }
    ]
  },
  all: {
    name: "Colección Completa",
    heroTitle: "Elegancia Sin Tiempo para Todos",
    heroSubtitle: "Descubre nuestra selección global de prendas y accesorios organizados para damas, caballeros y los más pequeños de la casa.",
    heroBadge: "CATÁLOGO GLOBAL AURA 2026",
    heroBg: "linear-gradient(180deg, rgba(23, 21, 19, 0.3) 0%, rgba(23, 21, 19, 0.8) 100%), url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1920&auto=format&fit=crop')",
    lookTitle: "El Look Completo: Sastrería & Distinción",
    lookDesc: "Una cuidada composición de nuestras piezas insignes que representan la filosofía de lujo silencioso de AURA Studio.",
    lookImage: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop",
    lookHotspots: [
      { top: "38%", left: "48%", productId: 101, label: "Traje Dos Piezas en Lino" },
      { top: "68%", left: "75%", productId: 108, label: "Reloj Cronógrafo Suizo" },
      { top: "25%", left: "20%", productId: 110, label: "Extrait Oud & Tabac" }
    ],
    categories: [
      { id: "all", label: "Todo el Catálogo" },
      { id: "trajes", label: "Trajes & Blazers" },
      { id: "vestidos", label: "Vestidos" },
      { id: "camisas", label: "Camisas & Tops" },
      { id: "pantalones", label: "Pantalones" },
      { id: "carteras", label: "Carteras & Bolsos" },
      { id: "calzado", label: "Calzado" },
      { id: "relojes", label: "Relojería" },
      { id: "perfumes", label: "Fragancias" }
    ]
  }
};

/**
 * AUDITOR DE IMÁGENES EN TIEMPO REAL.
 * Escucha los errores de carga de TODAS las imágenes de la página (fase de
 * captura, porque el evento "error" de <img> no burbujea) y construye un informe
 * con el producto exacto y la URL que falló. Resuelve el problema de "enlaces
 * rotos o en blanco" de forma permanente: en pantalla nunca se ve un hueco
 * (entra el monograma AURA de respaldo) y en consola sabes qué línea corregir.
 *
 * Escribe imageReport() en la consola del navegador para ver el listado.
 */
const BROKEN_IMAGES = new Map();

function describeImageSource(url) {
  const id = (String(url).match(/photo-[0-9a-zA-Z_-]+/) || ["?"])[0];
  const prod = PRODUCTS.find((p) =>
    String(p.image).indexOf(id) !== -1 || p.colors.some((c) => String(c.image).indexOf(id) !== -1)
  );
  return { id: id, producto: prod ? prod.id + " · " + prod.name : "portada / decorativa", url: url };
}

function watchImageFailures() {
  document.addEventListener("error", (e) => {
    const el = e.target;
    if (!el || el.tagName !== "IMG") return;
    const src = el.dataset.originalSrc || el.getAttribute("src") || "";
    if (!src || src.indexOf("data:image") === 0) return;

    el.dataset.originalSrc = src;
    if (!BROKEN_IMAGES.has(src)) BROKEN_IMAGES.set(src, describeImageSource(src));

    // Red de seguridad universal, incluso para <img> que no la declaran en el HTML.
    if (el.src !== FALLBACK_IMG) {
      el.src = FALLBACK_IMG;
      el.classList.add("img-failed");
    }
  }, true);
}

function imageReport() {
  const rows = Array.from(BROKEN_IMAGES.values());
  if (!rows.length) {
    console.log("%c✔ AURA · Todas las imágenes cargaron correctamente.", "color:#2E7D32;font-weight:700");
    return [];
  }
  console.log("%c✖ AURA · " + rows.length + " imagen(es) no cargaron:", "color:#A33A3A;font-weight:700");
  console.table(rows);
  console.log("Corrígelas añadiendo su ID en MEDIA_OVERRIDES (inicio de app.js).");
  return rows;
}

// =========================================================================
// 3. ESTADO GLOBAL REACTIVO CON PERSISTENCIA EN LOCALSTORAGE & HISTORIAL
// =========================================================================

// Lectura defensiva de localStorage: un dato corrupto ya NO rompe toda la tienda.
function safeRead(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed === null || parsed === undefined ? fallback : parsed;
  } catch (err) {
    console.warn("AURA: dato local dañado en '" + key + "', se reinicia.", err);
    try { localStorage.removeItem(key); } catch (e) {}
    return fallback;
  }
}
function safeWrite(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); }
  catch (err) { console.warn("AURA: no se pudo guardar '" + key + "'.", err); }
}

// El tope del deslizador se calcula desde el catálogo real (antes estaba fijo en 500
// y ocultaba piezas si alguien subía un precio por encima de ese número).
const CATALOG_MAX_PRICE = Math.ceil(Math.max.apply(null, PRODUCTS.map((p) => p.price)) / 10) * 10;
const CATALOG_MIN_PRICE = Math.floor(Math.min.apply(null, PRODUCTS.map((p) => p.price)) / 5) * 5;

// Reglas comerciales centralizadas (antes repetidas a mano por todo el archivo).
const SHOP = { freeShippingFrom: 75, flatShipping: 12, coupons: { AURA15: 15 } };

// Las portadas viven en DEPARTMENT_CONFIG, así que la capa de medios se aplica
// una vez que ambas estructuras existen.
applyMediaOverrides();

const State = {
  currentDept: "mujer", // Por defecto empezamos en Mujer para demostrar el aislamiento
  currentSubcat: "all",
  currentInfantSegment: "all",
  selectedSizes: new Set(),
  selectedColors: new Set(),
  maxPrice: CATALOG_MAX_PRICE,
  sortBy: "featured",
  searchQuery: "",
  searchScope: "department", // "department" | "global"
  scopeAutoEscalated: false, // true si el alcance lo amplió el sistema, no el usuario

  // Carrito persistente
  cart: safeRead("aura_cart", []),
  // Favoritos persistentes
  wishlist: new Set(safeRead("aura_wishlist", [])),

  // Descuento (ahora también persistente entre recargas)
  appliedDiscount: safeRead("aura_discount", 0)
};

// Formato de Moneda en Dólares USD (muestra centavos solo cuando existen)
function formatUSD(amount) {
  const num = Number(amount) || 0;
  const hasCents = Math.abs(Math.round(num * 100) % 100) > 0;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: hasCents ? 2 : 0
  }).format(num);
}

// Bloqueo centralizado del scroll del documento mientras haya modales o cajones abiertos
function syncBodyScrollLock() {
  const hasOpenOverlay = Boolean(
    document.querySelector(".quick-view-modal.active, .size-guide-modal.active, .cart-drawer.active")
  );
  document.body.style.overflow = hasOpenOverlay ? "hidden" : "";
}

// Normalización de cadenas para búsquedas inteligentes
function cleanText(str) {
  return (str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

// Escapado de HTML: los nombres y descripciones se inyectan con innerHTML, así que
// cualquier comilla o símbolo < > del catálogo podía romper la tarjeta.
function escapeHtml(str) {
  return String(str === null || str === undefined ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Etiquetas legibles para los segmentos infantiles (antes se imprimía "ninas" en crudo).
const SEGMENT_LABELS = { all: "Todo Infantil", bebes: "Bebés (0-18m)", ninas: "Niñas (2-9a)", ninos: "Niños (2-9a)" };
function formatSegmentName(seg) {
  return SEGMENT_LABELS[seg] || seg;
}

// Etiqueta del selector de alcance de búsqueda, siempre sincronizada con el depto activo.
function scopeLabel() {
  if (State.searchScope === "global") {
    return State.scopeAutoEscalated ? "Ampliado a: Toda la tienda" : "Buscando en: Toda la tienda";
  }
  const name = DEPARTMENT_CONFIG[State.currentDept] ? DEPARTMENT_CONFIG[State.currentDept].name : "este depto";
  return "Buscando en: " + name;
}

function syncScopeButton() {
  const btn = document.getElementById("searchScopeToggle");
  if (!btn) return;
  btn.textContent = scopeLabel();
  btn.classList.toggle("scope-global", State.searchScope === "global");
  btn.setAttribute("aria-pressed", State.searchScope === "global" ? "true" : "false");
}

// Desplazamiento a una sección sin ensuciar el hash del router de departamentos.
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

// =========================================================================
// 4. CONTROLADOR DEL HISTORIAL Y ROUTER (URL HASH SYNC)
// Permite que recargar o usar Atrás/Adelante mantenga el departamento y filtros
// =========================================================================

// Devuelve true si el hash es de estado (#dept=...) y no un ancla de sección (#filosofia).
function isStateHash(hash) {
  return /(^|&)(dept|subcat|segment|q|scope)=/.test(hash);
}

function syncStateFromUrl() {
  const hash = window.location.hash.replace("#", "");
  if (!hash || !isStateHash(hash)) return false;

  const params = new URLSearchParams(hash);
  const dept = params.get("dept");
  const subcat = params.get("subcat");
  const segment = params.get("segment");
  const search = params.get("q");
  const scope = params.get("scope");

  if (dept && ["hombre", "mujer", "infantil", "all"].includes(dept)) {
    State.currentDept = dept;
  }
  State.currentSubcat = subcat || "all";
  State.currentInfantSegment =
    segment && ["all", "bebes", "ninas", "ninos"].includes(segment) ? segment : "all";
  State.searchQuery = search || "";
  State.searchScope = scope === "global" ? "global" : "department";
  return true;
}

// push = entrada nueva en el historial (cambio de departamento).
// replace = se reescribe la actual (teclear en el buscador, mover el precio),
// para no llenar el botón Atrás del navegador con un paso por cada letra.
function updateUrlHash(mode = "push") {
  const params = new URLSearchParams();
  params.set("dept", State.currentDept);
  if (State.currentSubcat !== "all") params.set("subcat", State.currentSubcat);
  if (State.currentDept === "infantil" && State.currentInfantSegment !== "all") {
    params.set("segment", State.currentInfantSegment);
  }
  if (State.searchQuery) params.set("q", State.searchQuery);
  if (State.searchScope === "global") params.set("scope", "global");

  const newHash = `#${params.toString()}`;
  if (window.location.hash === newHash) return;
  if (mode === "replace") history.replaceState(null, "", newHash);
  else history.pushState(null, "", newHash);
}

// =========================================================================
// 5. INICIALIZACIÓN DE LA APLICACIÓN
// =========================================================================

// Arranque idempotente. Dos problemas reales que esto resuelve:
//  a) Si app.js se carga con defer, desde el <head> o inyectado dinámicamente,
//     DOMContentLoaded ya pudo haberse disparado y la tienda quedaba EN BLANCO.
//  b) Si el script se incluye dos veces, se duplicaban todos los listeners y cada
//     botón (alcance de búsqueda, mega menú...) se activaba y desactivaba solo.
let auraBooted = false;

function bootAuraStudio() {
  if (auraBooted) return;
  auraBooted = true;

  // El deslizador se ajusta al catálogo real antes de pintar nada.
  const pr = document.getElementById("priceRange");
  if (pr) {
    pr.min = String(CATALOG_MIN_PRICE);
    pr.max = String(CATALOG_MAX_PRICE);
    pr.value = String(CATALOG_MAX_PRICE);
  }
  const pd = document.getElementById("priceDisplay");
  if (pd) pd.textContent = `$${CATALOG_MAX_PRICE} USD`;

  // Se lee la URL ANTES de pintar y los filtros del enlace se conservan
  // (antes applyDepartment los borraba y los enlaces compartidos no funcionaban).
  const hadState = syncStateFromUrl();
  setupEventListeners();
  applyDepartment(State.currentDept, false, hadState);

  // El texto buscado en la URL se vuelca en el input para que sea visible.
  const si = document.getElementById("searchInput");
  if (si && State.searchQuery) si.value = State.searchQuery;
  syncScopeButton();

  updateCartUI();
  updateWishlistUI();
  watchImageFailures();
  auditCatalog();

  // Si existe configuración de base de datos (Supabase), sincroniza catálogo remoto
  if (window.AuraDB && typeof window.AuraDB.isConfigured === "function" && window.AuraDB.isConfigured()) {
    window.AuraDB.fetchProducts().then((remoteProducts) => {
      if (Array.isArray(remoteProducts) && remoteProducts.length > 0) {
        PRODUCTS.length = 0;
        remoteProducts.forEach((p) => PRODUCTS.push(p));
        applyMediaOverrides();
        renderFacetedFilters();
        renderProducts();
      }
    }).catch((err) => console.warn("AURA DB: usando catálogo local de respaldo.", err));
  }

  // Informe de imágenes rotas cuando la página ya ha tenido tiempo de cargarlas.
  window.addEventListener("load", () => setTimeout(imageReport, 1500));

  // Soporte a botones Atrás y Adelante del navegador
  window.addEventListener("popstate", () => {
    if (!syncStateFromUrl()) return;
    const inp = document.getElementById("searchInput");
    if (inp) inp.value = State.searchQuery;
    applyDepartment(State.currentDept, false, true);
    syncScopeButton();
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootAuraStudio);
} else {
  bootAuraStudio();
}

// =========================================================================
// 6. CAMBIO Y SINCRONIZACIÓN DE DEPARTAMENTO (CORE ISOLATION)
// =========================================================================

function applyDepartment(deptKey, updateHash = true, preserveFilters = false, overrides = null) {
  State.currentDept = deptKey;

  // Al cambiar de departamento se limpian los filtros para evitar contaminación
  // entre secciones. Con preserveFilters=true (enlaces compartidos, Atrás/Adelante,
  // mega menú) se respeta lo que pedía la URL o los overrides recibidos.
  if (!preserveFilters) {
    State.currentSubcat = "all";
    State.currentInfantSegment = "all";
    State.searchQuery = "";
    const si = document.getElementById("searchInput");
    if (si) si.value = "";
  }
  if (overrides) {
    if (overrides.subcat !== undefined) State.currentSubcat = overrides.subcat;
    if (overrides.segment !== undefined) State.currentInfantSegment = overrides.segment;
  }
  State.selectedSizes.clear();
  State.selectedColors.clear();
  State.maxPrice = CATALOG_MAX_PRICE;

  const pr = document.getElementById("priceRange");
  const pd = document.getElementById("priceDisplay");
  if (pr) pr.value = String(CATALOG_MAX_PRICE);
  if (pd) pd.textContent = `$${CATALOG_MAX_PRICE} USD`;

  const config = DEPARTMENT_CONFIG[deptKey] || DEPARTMENT_CONFIG.all;

  // 1. Actualizar Hero Editorial Split-Screen
  const heroMediaImg = document.getElementById("heroMediaImg");
  const heroTitle = document.getElementById("heroTitle");
  const heroSubtitle = document.getElementById("heroSubtitle");
  const heroBadge = document.getElementById("heroBadge");

  if (heroMediaImg) {
    const imgUrlMatch = typeof config.heroBg === "string" ? config.heroBg.match(/url\(['"]?([^'")]+)['"]?\)/) : null;
    heroMediaImg.src = (imgUrlMatch && imgUrlMatch[1]) || config.lookImage;
    heroMediaImg.alt = config.heroTitle;
  }
  if (heroTitle) {
    const parts = config.heroTitle.split(/\s*[&:]\s*/);
    if (parts.length >= 2) {
      heroTitle.innerHTML = `<span class="hero-title-primary">${parts[0].trim()}.</span><span class="hero-title-muted">${parts.slice(1).join(" · ").trim()}.</span>`;
    } else {
      heroTitle.textContent = config.heroTitle;
    }
  }
  if (heroSubtitle) heroSubtitle.textContent = config.heroSubtitle;
  if (heroBadge) heroBadge.textContent = config.heroBadge;

  // 2. Actualizar Breadcrumbs
  renderBreadcrumbs();

  // 3. Actualizar Pestañas del Encabezado & Menú
  document.querySelectorAll("[data-dept-trigger]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.deptTrigger === deptKey);
  });

  // 4. Actualizar Segmentos Infantiles (si aplica)
  const infantSegmentBar = document.getElementById("infantSegmentBar");
  if (infantSegmentBar) {
    if (deptKey === "infantil") {
      infantSegmentBar.style.display = "flex";
      renderInfantSegments();
    } else {
      infantSegmentBar.style.display = "none";
    }
  }

  // 5. Actualizar Barra de Categorías / Facetas
  renderFacetedFilters();

  // 6. Actualizar Sección "El Look Completo" (Shop the Look) Sincronizada
  renderShopTheLook(config);

  // 7. Renderizar Productos del Departamento
  renderProducts();

  // 8. El botón de alcance de búsqueda debe mostrar SIEMPRE el departamento activo
  syncScopeButton();

  // 9. Sincronizar URL
  if (updateHash) updateUrlHash("push");
}

// Breadcrumbs dinámicos
function renderBreadcrumbs() {
  const container = document.getElementById("breadcrumbsContainer");
  if (!container) return;

  const deptName = DEPARTMENT_CONFIG[State.currentDept]?.name || "Colección";
  let html = `<a href="#dept=all" data-dept-link="all">Inicio</a> <i class="fa-solid fa-chevron-right"></i> `;

  if (State.currentDept !== "all") {
    html += `<span class="crumb-current">${deptName}</span>`;
  } else {
    html += `<span class="crumb-current">Todas las Colecciones</span>`;
  }

  if (State.currentDept === "infantil" && State.currentInfantSegment !== "all") {
    html += ` <i class="fa-solid fa-chevron-right"></i> <span class="crumb-current">${escapeHtml(formatSegmentName(State.currentInfantSegment))}</span>`;
  }

  if (State.currentSubcat !== "all") {
    html += ` <i class="fa-solid fa-chevron-right"></i> <span class="crumb-current">${formatSubcatName(State.currentSubcat)}</span>`;
  }

  container.innerHTML = html;
}

// Renderizador del Look Completo sincronizado por departamento
function renderShopTheLook(config) {
  const titleEl = document.getElementById("lookTitle");
  const descEl = document.getElementById("lookDesc");
  const imgEl = document.getElementById("lookHeroImg");
  const hotspotsContainer = document.getElementById("hotspotsContainer");
  const itemsListEl = document.getElementById("lookItemsList");

  if (titleEl) titleEl.textContent = config.lookTitle;
  if (descEl) descEl.textContent = config.lookDesc;
  if (imgEl) {
    imgEl.src = config.lookImage;
    imgEl.alt = config.lookTitle;
    imgEl.onerror = function () { this.onerror = null; this.src = FALLBACK_IMG; };
  }

  // Hotspots interactivos colocados exactamente sobre las prendas
  if (hotspotsContainer) {
    hotspotsContainer.innerHTML = config.lookHotspots.map(spot => {
      const prod = PRODUCTS.find(p => p.id === spot.productId);
      if (!prod) return "";
      const leftVal = parseFloat(spot.left);
      const alignClass = leftVal <= 28 ? "align-left" : leftVal >= 68 ? "align-right" : "";
      return `
        <div class="hotspot" style="top: ${spot.top}; left: ${spot.left};" data-product-id="${prod.id}">
          <button type="button" class="hotspot-dot" aria-label="Ver ${escapeHtml(prod.name)}" title="${escapeHtml(prod.name)}" data-quickview="${prod.id}"></button>
          <div class="hotspot-popover ${alignClass}">
            <img src="${prod.image}" alt="${escapeHtml(prod.name)}">
            <div class="popover-details">
              <h4>${escapeHtml(prod.name)}</h4>
              <p class="popover-price">${formatUSD(prod.price)}</p>
              <button type="button" class="btn-micro" data-quickview="${prod.id}">Ver Ficha &amp; Añadir</button>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  // Lista lateral de piezas del look
  if (itemsListEl) {
    itemsListEl.innerHTML = config.lookHotspots.map(spot => {
      const prod = PRODUCTS.find(p => p.id === spot.productId);
      if (!prod) return "";
      return `
        <div class="look-list-card">
          <img src="${prod.image}" alt="${escapeHtml(prod.name)}" loading="lazy">
          <div class="look-item-desc">
            <h5>${escapeHtml(prod.name)}</h5>
            <span class="price">${formatUSD(prod.price)}</span>
          </div>
          <button type="button" class="btn btn-sm btn-outline" data-quickview="${prod.id}">Elegir Talla</button>
        </div>
      `;
    }).join("");
  }
}

// Sub-segmentos de la sección infantil
function renderInfantSegments() {
  const container = document.getElementById("infantSegmentPills");
  if (!container) return;

  const segments = DEPARTMENT_CONFIG.infantil.segments;
  container.innerHTML = segments.map(seg => `
    <button class="infant-seg-pill ${seg.id === State.currentInfantSegment ? 'active' : ''}" data-segment="${seg.id}">
      ${seg.label}
    </button>
  `).join("");

  container.querySelectorAll(".infant-seg-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      container.querySelectorAll(".infant-seg-pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      State.currentInfantSegment = pill.dataset.segment;
      renderBreadcrumbs();
      renderFacetedFilters();
      renderProducts();
      updateUrlHash();
    });
  });
}

// =========================================================================
// 7. FILTROS FACETADOS DINÁMICOS & COMBINABLES (FACETED SEARCH)
// =========================================================================

function renderFacetedFilters() {
  const subcatWrap = document.getElementById("subcatPillsWrap");
  const sizeChipsWrap = document.getElementById("sizeChipsWrap");
  const colorChipsWrap = document.getElementById("colorChipsWrap");

  // FACETAS EN CASCADA.
  // Cada faceta se calcula con TODOS los demás filtros ya aplicados, excepto el
  // suyo propio. Antes se calculaban sobre el departamento entero: al filtrar
  // por "calzado" el panel seguía ofreciendo tallas S/M/L o "100 ml", y elegir
  // una de ellas vaciaba la grilla. Ese era el origen de los resultados erróneos.
  const subcatPool = getFacetPool("subcat");
  const sizePool = getFacetPool("size");
  const colorPool = getFacetPool("color");

  // 1. Subcategorías disponibles
  if (subcatWrap) {
    const configCats = DEPARTMENT_CONFIG[State.currentDept]?.categories || DEPARTMENT_CONFIG.all.categories;
    // Filtrar para mostrar únicamente las categorías que tengan productos en el pool
    const activeSubcatsWithProducts = new Set(subcatPool.map(p => asKey(p.subcategory)));

    subcatWrap.innerHTML = configCats
      .filter(c => c.id === "all" || activeSubcatsWithProducts.has(c.id))
      .map(cat => `
        <button class="subcat-pill ${cat.id === State.currentSubcat ? 'active' : ''}" data-subcat="${cat.id}">
          ${cat.label}
        </button>
      `).join("");

    subcatWrap.querySelectorAll(".subcat-pill").forEach(pill => {
      pill.addEventListener("click", () => {
        subcatWrap.querySelectorAll(".subcat-pill").forEach(p => p.classList.remove("active"));
        pill.classList.add("active");
        State.currentSubcat = asKey(pill.dataset.subcat);
        renderBreadcrumbs();
        renderFacetedFilters();   // las tallas y colores se recalculan en cascada
        renderProducts();
        updateUrlHash();
      });
    });
  }

  // 2. Tallas únicas que existen en el departamento activo
  if (sizeChipsWrap) {
    const allSizes = new Set();
    sizePool.forEach(p => (p.sizes || []).forEach(s => allSizes.add(asKey(s))));
    // Las tallas ya seleccionadas siguen visibles aunque la cascada las deje
    // fuera, para poder deseleccionarlas.
    State.selectedSizes.forEach(s => allSizes.add(s));

    sizeChipsWrap.innerHTML = sortSizes(Array.from(allSizes)).map(sz => `
      <button type="button" class="size-chip-filter ${State.selectedSizes.has(sz) ? 'active' : ''}"
              data-size="${escapeHtml(sz)}" aria-pressed="${State.selectedSizes.has(sz) ? 'true' : 'false'}">
        ${escapeHtml(sz)}
      </button>
    `).join("");

    sizeChipsWrap.querySelectorAll(".size-chip-filter").forEach(btn => {
      btn.addEventListener("click", () => {
        const sz = asKey(btn.dataset.size);   // el dataset siempre devuelve String
        if (State.selectedSizes.has(sz)) State.selectedSizes.delete(sz);
        else State.selectedSizes.add(sz);
        renderFacetedFilters();               // recalcula la cascada
        renderProducts();
      });
    });
  }

  // 3. Colores que existen en el departamento activo
  if (colorChipsWrap) {
    const colorMap = new Map();
    colorPool.forEach(p => {
      (p.colors || []).forEach(c => {
        const name = asKey(c && c.name);
        if (name && !colorMap.has(name)) colorMap.set(name, c.hex);
      });
    });
    State.selectedColors.forEach(name => {
      if (!colorMap.has(name)) {
        const src = PRODUCTS.find(p => (p.colors || []).some(c => asKey(c.name) === name));
        const hex = src ? src.colors.find(c => asKey(c.name) === name).hex : "#CCCCCC";
        colorMap.set(name, hex);
      }
    });

    colorChipsWrap.innerHTML = Array.from(colorMap.entries()).map(([cName, cHex]) => `
      <button type="button" class="color-dot-filter ${State.selectedColors.has(cName) ? 'active' : ''}"
              style="background-color: ${escapeHtml(cHex)};" title="${escapeHtml(cName)}"
              aria-label="Color ${escapeHtml(cName)}" aria-pressed="${State.selectedColors.has(cName) ? 'true' : 'false'}"
              data-color="${escapeHtml(cName)}"></button>
    `).join("");

    colorChipsWrap.querySelectorAll(".color-dot-filter").forEach(btn => {
      btn.addEventListener("click", () => {
        const col = asKey(btn.dataset.color);
        if (State.selectedColors.has(col)) State.selectedColors.delete(col);
        else State.selectedColors.add(col);
        renderFacetedFilters();
        renderProducts();
      });
    });
  }

  renderActiveFilterChips();
}

/**
 * Ordena las tallas de forma natural y agrupada: primero el escalado de ropa
 * (XS-XXL), luego las numéricas (30, 32, 40R...) y al final las medidas de
 * accesorios (100 ml, 50 cm, 40mm, Bifold Estándar). Antes salían en el orden
 * accidental del catálogo y el panel resultaba ilegible.
 */
const LETTER_SIZES = ["XS", "S", "M", "L", "XL", "XXL", "XXXL"];
function sortSizes(list) {
  const rank = (s) => {
    const key = asKey(s).toUpperCase();
    const letterIdx = LETTER_SIZES.indexOf(key);
    if (letterIdx !== -1) return [0, letterIdx, key];
    const num = parseFloat(key);
    if (Number.isFinite(num) && /^[0-9]/.test(key)) {
      const isMeasure = /(ML|CM|MM|L)$/.test(key.replace(/\s+/g, ""));
      return [isMeasure ? 2 : 1, num, key];
    }
    return [3, 0, key];
  };
  return list.slice().sort((a, b) => {
    const ra = rank(a), rb = rank(b);
    return ra[0] - rb[0] || ra[1] - rb[1] || String(ra[2]).localeCompare(String(rb[2]));
  });
}

// Chips de filtros activos con botón 'x' para eliminar
function renderActiveFilterChips() {
  const bar = document.getElementById("activeFilterChipsBar");
  if (!bar) return;

  const chips = [];

  if (State.currentSubcat !== "all") {
    chips.push({ type: "subcat", label: `Categoría: ${formatSubcatName(State.currentSubcat)}` });
  }

  if (State.currentDept === "infantil" && State.currentInfantSegment !== "all") {
    chips.push({ type: "segment", label: `Segmento: ${formatSegmentName(State.currentInfantSegment)}` });
  }

  if (State.maxPrice < CATALOG_MAX_PRICE) {
    chips.push({ type: "price", label: `Precio hasta ${formatUSD(State.maxPrice)}` });
  }

  if (isGlobalSearchActive()) {
    chips.push({
      type: "scope",
      label: State.scopeAutoEscalated ? "Alcance ampliado automáticamente" : "Alcance: toda la tienda"
    });
  }

  State.selectedSizes.forEach(s => {
    chips.push({ type: "size", val: s, label: `Talla: ${s}` });
  });

  State.selectedColors.forEach(c => {
    chips.push({ type: "color", val: c, label: `Color: ${c}` });
  });

  if (State.searchQuery) {
    chips.push({ type: "search", label: `Búsqueda: "${State.searchQuery}"` });
  }

  if (chips.length === 0) {
    bar.innerHTML = "";
    bar.style.display = "none";
    return;
  }

  bar.style.display = "flex";
  bar.innerHTML = `
    <span class="active-chips-label"><i class="fa-solid fa-filter"></i> Filtros aplicados:</span>
    ${chips.map(c => `
      <span class="active-chip">
        ${escapeHtml(c.label)}
        <button type="button" class="remove-chip-btn" data-type="${c.type}" data-val="${escapeHtml(c.val || '')}" aria-label="Quitar filtro ${escapeHtml(c.label)}">&times;</button>
      </span>
    `).join("")}
    <button class="clear-all-chips-btn" id="clearAllFiltersBtn">Limpiar Todos</button>
  `;

  // Remover chip individual
  bar.querySelectorAll(".remove-chip-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const t = btn.dataset.type;
      const v = btn.dataset.val;

      if (t === "subcat") State.currentSubcat = "all";
      else if (t === "segment") {
        State.currentInfantSegment = "all";
        renderInfantSegments();
      }
      else if (t === "size") State.selectedSizes.delete(v);
      else if (t === "color") State.selectedColors.delete(v);
      else if (t === "search") {
        State.searchQuery = "";
        const si = document.getElementById("searchInput");
        if (si) si.value = "";
      }
      else if (t === "price") {
        State.maxPrice = CATALOG_MAX_PRICE;
        const pr = document.getElementById("priceRange");
        const pd = document.getElementById("priceDisplay");
        if (pr) pr.value = String(CATALOG_MAX_PRICE);
        if (pd) pd.textContent = `$${CATALOG_MAX_PRICE} USD`;
      }
      else if (t === "scope") {
        State.searchScope = "department";
        State.scopeAutoEscalated = false;
        syncScopeButton();
      }

      renderFacetedFilters();
      renderProducts();
      updateUrlHash("replace");
    });
  });

  const clearAll = document.getElementById("clearAllFiltersBtn");
  if (clearAll) {
    clearAll.addEventListener("click", resetAllFilters);
  }
}

function resetAllFilters() {
  State.currentSubcat = "all";
  State.currentInfantSegment = "all";
  State.selectedSizes.clear();
  State.selectedColors.clear();
  State.maxPrice = CATALOG_MAX_PRICE;
  State.searchQuery = "";
  State.searchScope = "department";
  State.scopeAutoEscalated = false;

  const si = document.getElementById("searchInput");
  if (si) si.value = "";

  const pr = document.getElementById("priceRange");
  const pd = document.getElementById("priceDisplay");
  if (pr) pr.value = String(CATALOG_MAX_PRICE);
  if (pd) pd.textContent = `$${CATALOG_MAX_PRICE} USD`;

  syncScopeButton();
  if (State.currentDept === "infantil") renderInfantSegments();
  renderFacetedFilters();
  renderProducts();
  updateUrlHash("replace");
}

// =========================================================================
// 7-BIS. MOTOR DE FILTRADO
// Cada condición es un predicado puro e independiente. Todos normalizan el
// tipo de dato antes de comparar: los valores que vienen del DOM (dataset,
// input range) son SIEMPRE String, y compararlos en crudo contra números o
// contra elementos de un Array produce coincidencias falsas.
// =========================================================================

/** Normaliza cualquier valor a String comparable (sin espacios sobrantes). */
function asKey(value) {
  return String(value === null || value === undefined ? "" : value).trim();
}

/** Normaliza cualquier valor a Number finito. Devuelve null si no es numérico. */
function asNumber(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

/** ¿Está el usuario viendo resultados fuera del departamento activo? */
function isGlobalSearchActive() {
  return State.searchScope === "global" && Boolean(asKey(State.searchQuery));
}

// --- Predicados individuales -------------------------------------------

function matchesDepartment(p, scope) {
  const effectiveScope = scope || (isGlobalSearchActive() ? "global" : "department");
  if (effectiveScope === "global") return true;
  if (State.currentDept === "all") return true;
  if (!Array.isArray(p.departments)) return false;
  const target = asKey(State.currentDept);
  return p.departments.some((d) => asKey(d) === target);
}

function matchesSegment(p, scope) {
  const effectiveScope = scope || (isGlobalSearchActive() ? "global" : "department");
  if (effectiveScope === "global") return true;
  if (State.currentDept !== "infantil") return true;
  if (asKey(State.currentInfantSegment) === "all") return true;
  return asKey(p.infantSegment) === asKey(State.currentInfantSegment);
}

function matchesSubcategory(p) {
  const target = asKey(State.currentSubcat);
  if (!target || target === "all") return true;
  return asKey(p.subcategory) === target;   // coincidencia EXACTA de String
}

function matchesSize(p) {
  if (State.selectedSizes.size === 0) return true;
  if (!Array.isArray(p.sizes)) return false;
  // El producto entra sólo si UNA de sus tallas coincide exactamente con
  // alguna de las seleccionadas. Sin includes() parciales ni coerciones.
  return p.sizes.some((s) => State.selectedSizes.has(asKey(s)));
}

function matchesColor(p) {
  if (State.selectedColors.size === 0) return true;
  if (!Array.isArray(p.colors)) return false;
  return p.colors.some((c) => State.selectedColors.has(asKey(c && c.name)));
}

function matchesPrice(p) {
  const limit = asNumber(State.maxPrice);
  if (limit === null) return true;            // deslizador sin valor válido
  const price = asNumber(p.price);
  if (price === null) return false;           // producto sin precio: se oculta
  return price <= limit;                      // Number vs Number, siempre
}

function matchesSearch(p) {
  const q = cleanText(asKey(State.searchQuery));
  if (!q) return true;

  // Tolerancia a errores de tecleo y a sinónimos frecuentes
  const isReloj = (q.includes("reloj") || q.includes("relog")) && asKey(p.subcategory) === "relojes";
  const isBilletera = (q.includes("billetera") || q.includes("tarjetero")) && asKey(p.subcategory) === "billeteras";
  const isPerfume = (q.includes("perfume") || q.includes("fragancia")) && asKey(p.category) === "fragancias";

  return cleanText(p.name).includes(q) ||
    cleanText(p.description).includes(q) ||
    cleanText(p.subcategory).includes(q) ||
    cleanText(p.category).includes(q) ||
    (Array.isArray(p.colors) && p.colors.some((c) => cleanText(c && c.name).includes(q))) ||
    (Array.isArray(p.sizes) && p.sizes.some((s) => cleanText(s) === q)) ||
    isReloj || isBilletera || isPerfume;
}

/**
 * Pool de productos.
 * @param {boolean} applyFacetedFilters  false = sólo departamento y segmento.
 * @param {object}  options
 *        options.scope  "department" | "global"  fuerza el alcance (sin tocar State)
 *        options.skip   Array con los filtros a omitir: "subcat" | "size" | "color" | "price"
 *                       Se usa para calcular las facetas (ver getFacetPool).
 */
function getFilteredPool(applyFacetedFilters = true, options = {}) {
  const scope = options.scope || null;
  const skip = Array.isArray(options.skip) ? options.skip : [];
  const omit = (name) => skip.indexOf(name) !== -1;

  return PRODUCTS.filter((p) => {
    if (!matchesDepartment(p, scope)) return false;
    if (!matchesSegment(p, scope)) return false;
    if (!applyFacetedFilters) return true;

    if (!omit("subcat") && !matchesSubcategory(p)) return false;
    if (!omit("size") && !matchesSize(p)) return false;
    if (!omit("color") && !matchesColor(p)) return false;
    if (!omit("price") && !matchesPrice(p)) return false;
    if (!matchesSearch(p)) return false;
    return true;
  });
}

/**
 * Pool para calcular UNA faceta concreta: se aplican todos los filtros MENOS
 * el de esa faceta. Es lo que hace que el panel sea coherente (faceted search
 * en cascada): las tallas que se ofrecen son sólo las que existen dentro de la
 * categoría, el color y el precio ya elegidos, de modo que es imposible
 * construir una combinación que devuelva cero resultados.
 */
function getFacetPool(facetName) {
  return getFilteredPool(true, { skip: [facetName] });
}

/**
 * ESCAPE AUTOMÁTICO DE BÚSQUEDA.
 * Si lo buscado no existe en el departamento activo (p. ej. "reloj" dentro de
 * Infantil), en vez de devolver una pantalla vacía se amplía la búsqueda a todo
 * el catálogo y se avisa al usuario con #globalScopeNotice.
 * Es reversible: en cuanto la consulta vuelve a tener resultados en el
 * departamento, o se borra, el alcance regresa solo. Nunca pisa una elección
 * manual del usuario (scopeAutoEscalated distingue ambos casos).
 * @returns {boolean} true si el alcance se amplió automáticamente.
 */
function resolveSearchScope() {
  const query = asKey(State.searchQuery);

  // Sin búsqueda: se deshace cualquier ampliación automática previa.
  if (!query) {
    if (State.scopeAutoEscalated) {
      State.searchScope = "department";
      State.scopeAutoEscalated = false;
    }
    return false;
  }

  // Departamento "all" ya abarca todo el catálogo: no hay nada que ampliar.
  if (State.currentDept === "all") return false;

  const hitsInDept = getFilteredPool(true, { scope: "department" }).length;

  if (State.searchScope === "department") {
    if (hitsInDept === 0) {
      const hitsGlobal = getFilteredPool(true, { scope: "global" }).length;
      if (hitsGlobal > 0) {
        State.searchScope = "global";
        State.scopeAutoEscalated = true;
        return true;
      }
    }
    return false;
  }

  // Ya estamos en global por ampliación automática: si el departamento vuelve
  // a tener resultados, se regresa a él.
  if (State.scopeAutoEscalated && hitsInDept > 0) {
    State.searchScope = "department";
    State.scopeAutoEscalated = false;
  }
  return State.scopeAutoEscalated;
}

// =========================================================================
// 8. RENDERIZADO DE LA GRILLA DE PRODUCTOS CON SKELETON LOADING
// =========================================================================

let currentRenderToken = 0;

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const countLabel = document.getElementById("catalogCountLabel");
  const emptyBox = document.getElementById("emptyCatalog");
  const warningBox = document.getElementById("fewItemsWarning");
  const scopeNotice = document.getElementById("globalScopeNotice");
  if (!grid) return;

  const thisToken = ++currentRenderToken;
  grid.setAttribute("aria-busy", "true");

  // Estado de carga discreto (Skeleton Loading)
  grid.innerHTML = Array(4).fill(0).map(() => `
    <div class="product-card skeleton-card">
      <div class="skeleton-box skeleton-img"></div>
      <div class="skeleton-box skeleton-text" style="width: 40%; margin-top: 14px;"></div>
      <div class="skeleton-box skeleton-text" style="width: 80%; height: 18px;"></div>
      <div class="skeleton-box skeleton-text" style="width: 30%;"></div>
    </div>
  `).join("");

  // Pequeño timeout no bloqueante para animación suave de micro-interacción
  setTimeout(() => {
    if (thisToken !== currentRenderToken) return;

    // Escape automático ANTES de calcular la grilla: si lo buscado no existe en
    // el departamento activo, el alcance se amplía a todo el catálogo.
    const autoEscaped = resolveSearchScope();
    syncScopeButton();

    let filtered = getFilteredPool(true);

    // Ordenamiento ("Destacados" ya no es un botón muerto: prioriza bestseller > novedad > rebaja)
    const featuredWeight = { bestseller: 0, new: 1, sale: 2 };
    if (State.sortBy === "price-asc") filtered.sort((a, b) => a.price - b.price);
    else if (State.sortBy === "price-desc") filtered.sort((a, b) => b.price - a.price);
    else if (State.sortBy === "rating") filtered.sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount);
    else filtered.sort((a, b) => {
      const wa = featuredWeight[a.tag] !== undefined ? featuredWeight[a.tag] : 3;
      const wb = featuredWeight[b.tag] !== undefined ? featuredWeight[b.tag] : 3;
      return wa - wb || b.rating - a.rating;
    });

    if (countLabel) {
      const deptName = DEPARTMENT_CONFIG[State.currentDept] ? DEPARTMENT_CONFIG[State.currentDept].name : "el catálogo";
      const donde = isGlobalSearchActive() ? "toda la tienda" : deptName;
      countLabel.textContent = filtered.length === 1
        ? `Mostrando 1 pieza en ${donde}`
        : `Mostrando ${filtered.length} piezas en ${donde}`;
    }

    // Aviso visible cuando la búsqueda sale del departamento activo. El texto
    // cambia según sea una ampliación automática o una elección del usuario.
    if (scopeNotice) {
      const visible = isGlobalSearchActive();
      scopeNotice.style.display = visible ? "flex" : "none";
      scopeNotice.classList.toggle("is-auto", Boolean(autoEscaped));
      const msg = document.getElementById("globalScopeMessage");
      if (msg && visible) {
        const deptName = DEPARTMENT_CONFIG[State.currentDept]
          ? DEPARTMENT_CONFIG[State.currentDept].name : "este departamento";
        msg.innerHTML = autoEscaped
          ? `No hay coincidencias de <strong>${escapeHtml(State.searchQuery)}</strong> en ${escapeHtml(deptName)}, `
            + `así que ampliamos la búsqueda a <strong>toda la tienda</strong>. Cada pieza indica su departamento.`
          : "Estás viendo resultados de <strong>toda la tienda</strong>, no solo del departamento activo. "
            + "Cada pieza indica su departamento en la etiqueta.";
      }
    }

    if (filtered.length === 0) {
      grid.innerHTML = "";
      grid.setAttribute("aria-busy", "false");
      if (emptyBox) emptyBox.style.display = "block";
      if (warningBox) warningBox.style.display = "none";
      return;
    }

    if (emptyBox) emptyBox.style.display = "none";

    const hasActiveFilters = State.selectedSizes.size > 0 ||
      State.selectedColors.size > 0 ||
      State.maxPrice < CATALOG_MAX_PRICE ||
      State.currentSubcat !== "all" ||
      Boolean(State.searchQuery);

    if (warningBox) {
      warningBox.style.display = (filtered.length <= 2 && hasActiveFilters) ? "block" : "none";
    }

    grid.innerHTML = filtered.map(product => {
      const isWish = State.wishlist.has(product.id);
      const activeColor = product.colors[0];

      // Muestras de color: ahora son <button> reales (accesibles con teclado) y
      // pasan los datos por data-* en vez de inyectar la URL dentro de un onclick,
      // que se rompía con cualquier comilla en el nombre del color.
      const swatchesHtml = product.colors.map((c, i) => `
        <button type="button"
              class="swatch-dot ${i === 0 ? 'active' : ''}"
              style="background-color: ${escapeHtml(c.hex)};"
              title="${escapeHtml(c.name)}"
              aria-label="Ver en color ${escapeHtml(c.name)}"
              data-swatch="${product.id}"
              data-img="${escapeHtml(c.image || product.image)}"></button>
      `).join("");

      const deptTag = product.infantSegment
        ? 'Petit • ' + formatSegmentName(product.infantSegment)
        : (DEPARTMENT_CONFIG[product.departments[0]] ? DEPARTMENT_CONFIG[product.departments[0]].name : product.departments[0]);

      return `
        <article class="product-card" data-id="${product.id}" id="card-prod-${product.id}">
          <div class="product-image-box">
            <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" id="img-prod-${product.id}"
                 loading="lazy" decoding="async">
            <div class="product-badges">
              ${product.badgeLabel ? `<span class="badge badge-tag-${escapeHtml(product.tag)}">${escapeHtml(product.badgeLabel)}</span>` : ''}
              <span class="gender-pill-badge">${escapeHtml(product.departments[0].toUpperCase())}</span>
            </div>
            <div class="card-actions">
              <button type="button" class="wishlist-btn-card ${isWish ? 'active' : ''}" data-wishlist="${product.id}"
                      aria-pressed="${isWish ? 'true' : 'false'}" aria-label="Guardar ${escapeHtml(product.name)} en favoritos">
                <i class="${isWish ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
              </button>
            </div>
            <button type="button" class="quick-view-hover-btn" data-quickview="${product.id}">
              <i class="fa-regular fa-eye"></i> Vista Rápida
            </button>
          </div>
          <div class="product-info">
            <div class="product-meta-header">
              <span class="product-category">${escapeHtml(formatSubcatName(product.subcategory))}</span>
              <span class="product-dept-tag">${escapeHtml(deptTag)}</span>
            </div>
            <h3 class="product-title">${escapeHtml(product.name)}</h3>
            <div class="product-rating">
              <i class="fa-solid fa-star"></i>
              <strong>${product.rating}</strong>
              <span>(${product.reviewsCount})</span>
            </div>
            <div class="product-price-row">
              <span class="current-price">${formatUSD(product.price)}</span>
              ${product.originalPrice ? `<span class="original-price">${formatUSD(product.originalPrice)}</span>` : ''}
            </div>
            <div class="swatches-row">
              ${swatchesHtml}
            </div>
            <button type="button" class="card-add-cart-btn" data-quickview="${product.id}">
              <i class="fa-solid fa-bag-shopping"></i> Elegir Talla &amp; Bolsa
            </button>
          </div>
        </article>
      `;
    }).join("");
    grid.setAttribute("aria-busy", "false");
  }, 120);
}

// Cambio de imagen al pulsar un color swatch en la tarjeta (delegado, ver §13)
function changeCardColor(btn) {
  const prodId = btn.dataset.swatch;
  const card = document.getElementById(`card-prod-${prodId}`);
  if (!card) return;
  const img = card.querySelector(`#img-prod-${prodId}`);
  const newImg = btn.dataset.img;
  if (img && newImg) img.src = newImg;

  card.querySelectorAll(".swatch-dot").forEach(d => d.classList.remove("active"));
  btn.classList.add("active");
}

// Refresca SOLO el corazón de una tarjeta. Antes se repintaba toda la grilla al
// marcar un favorito, con parpadeo de skeletons y salto del scroll.
function refreshWishlistButton(productId) {
  const btn = document.querySelector(`[data-wishlist="${productId}"]`);
  if (!btn) return;
  const active = State.wishlist.has(productId);
  btn.classList.toggle("active", active);
  btn.setAttribute("aria-pressed", active ? "true" : "false");
  const icon = btn.querySelector("i");
  if (icon) icon.className = (active ? "fa-solid" : "fa-regular") + " fa-heart";
}

// =========================================================================
// 9. VISTA RÁPIDA (QUICK VIEW) & "COMPLETA TU ESTILO"
// =========================================================================

function openQuickView(productId) {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod) return;

  const modal = document.getElementById("quickViewModal");
  const overlay = document.getElementById("quickViewOverlay");
  const content = document.getElementById("modalContentGrid");

  let selectedSize = prod.sizes[0];
  let selectedColor = prod.colors[0];
  let currentQty = 1;

  // Piezas complementarias: mismo departamento Y mismo segmento infantil, pero de
  // OTRA subcategoría. Antes sugería siempre los dos primeros productos del array
  // (a un pelele de bebé le proponía un vestido de niña, y a una camisa, otra camisa).
  const sameDept = PRODUCTS.filter(p =>
    p.id !== prod.id &&
    p.departments.some(d => prod.departments.includes(d)) &&
    (!prod.infantSegment || p.infantSegment === prod.infantSegment)
  );
  let recommendations = sameDept.filter(p => p.subcategory !== prod.subcategory).slice(0, 2);
  if (recommendations.length < 2) {
    recommendations = recommendations.concat(
      sameDept.filter(p => !recommendations.includes(p)).slice(0, 2 - recommendations.length)
    );
  }

  content.innerHTML = `
    <div class="modal-gallery">
      <img src="${escapeHtml(selectedColor.image || prod.image)}" alt="${escapeHtml(prod.name)}" id="modalMainImg">
    </div>
    <div class="modal-body">
      <div class="modal-meta-top">
        <span class="modal-category">${formatSubcatName(prod.subcategory)}</span>
        <span class="gender-pill-badge" style="position: static;">${prod.departments[0].toUpperCase()}</span>
      </div>
      <h2 class="modal-title" id="quickViewTitle">${escapeHtml(prod.name)}</h2>
      <div class="product-rating">
        <i class="fa-solid fa-star"></i>
        <strong>${prod.rating}</strong>
        <span>(${prod.reviewsCount} reseñas)</span>
      </div>
      <div class="modal-price-wrap">
        <span class="modal-price">${formatUSD(prod.price)}</span>
        ${prod.originalPrice ? `<span class="original-price">${formatUSD(prod.originalPrice)}</span>` : ''}
      </div>
      <p class="modal-desc">${escapeHtml(prod.description)}</p>

      <!-- Selector de Tallas con link a Guía de Tallas -->
      <div class="option-label">
        <span>Talla seleccionada: <strong id="modalSizeLabel">${selectedSize}</strong></span>
        <button type="button" class="size-guide-link" data-size-guide="${escapeHtml(prod.departments[0])}"><i class="fa-solid fa-ruler-horizontal"></i> Guía de Tallas</button>
      </div>
      <div class="size-selector">
        ${prod.sizes.map((sz, i) => `
          <button type="button" class="size-btn ${i === 0 ? 'active' : ''}" data-size="${escapeHtml(sz)}">${escapeHtml(sz)}</button>
        `).join("")}
      </div>

      <!-- Selector de Color que actualiza la foto del modal -->
      <div class="option-label">
        <span>Tono / Acabado: <strong id="modalColorLabel">${selectedColor.name}</strong></span>
      </div>
      <div class="color-selector">
        ${prod.colors.map((c, i) => `
          <button type="button" class="color-option ${i === 0 ? 'active' : ''}"
               style="background-color: ${escapeHtml(c.hex)};"
               title="${escapeHtml(c.name)}"
               aria-label="Color ${escapeHtml(c.name)}"
               data-color-name="${escapeHtml(c.name)}"
               data-color-img="${escapeHtml(c.image || prod.image)}"></button>
        `).join("")}
      </div>

      <!-- Botón de Compra -->
      <div class="modal-action-row">
        <div class="qty-control">
          <button class="qty-btn" id="modalQtyMinus">-</button>
          <span class="qty-num" id="modalQtyNum">1</span>
          <button class="qty-btn" id="modalQtyPlus">+</button>
        </div>
        <button class="btn btn-primary" id="modalAddToCartBtn" style="flex-grow: 1;">
          <i class="fa-solid fa-bag-shopping"></i> Añadir a la Bolsa
        </button>
      </div>

      <!-- Completa tu Estilo (Complete the Look) -->
      ${recommendations.length > 0 ? `
        <div class="complete-look-box">
          <h5><i class="fa-solid fa-sparkles"></i> Completa tu Estilo</h5>
          <div class="complete-look-items">
            ${recommendations.map(r => `
              <button type="button" class="rec-card" data-quickview="${r.id}">
                <img src="${escapeHtml(r.image)}" alt="${escapeHtml(r.name)}" loading="lazy">
                <div>
                  <h6>${escapeHtml(r.name)}</h6>
                  <span>${formatUSD(r.price)}</span>
                </div>
              </button>
            `).join("")}
          </div>
        </div>
      ` : ''}
    </div>
  `;

  // Eventos de selección en el Modal
  content.querySelectorAll(".size-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      content.querySelectorAll(".size-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      selectedSize = btn.dataset.size;
      document.getElementById("modalSizeLabel").textContent = selectedSize;
    });
  });

  content.querySelectorAll(".color-option").forEach(dot => {
    dot.addEventListener("click", () => {
      content.querySelectorAll(".color-option").forEach(d => d.classList.remove("active"));
      dot.classList.add("active");
      const cName = dot.dataset.colorName;
      const cImg = dot.dataset.colorImg;
      selectedColor = prod.colors.find(c => c.name === cName) || prod.colors[0];
      document.getElementById("modalColorLabel").textContent = selectedColor.name;
      if (cImg) document.getElementById("modalMainImg").src = cImg;
    });
  });

  const qtyNum = document.getElementById("modalQtyNum");
  document.getElementById("modalQtyMinus").addEventListener("click", () => {
    if (currentQty > 1) {
      currentQty--;
      qtyNum.textContent = currentQty;
    }
  });
  document.getElementById("modalQtyPlus").addEventListener("click", () => {
    currentQty++;
    qtyNum.textContent = currentQty;
  });

  document.getElementById("modalAddToCartBtn").addEventListener("click", () => {
    addToCart(prod, selectedSize, selectedColor.name, currentQty);
    closeQuickView();
    showToast(`✨ Añadido: ${prod.name} (${selectedSize} / ${selectedColor.name})`);
  });

  content.scrollTop = 0;
  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  overlay.classList.add("active");
  syncBodyScrollLock();
  lastFocusedElement = document.activeElement;
  const firstBtn = document.getElementById("closeModalBtn");
  if (firstBtn) firstBtn.focus();
}

// Devuelve el foco al elemento que abrió el modal (accesibilidad de teclado).
let lastFocusedElement = null;

function closeQuickView() {
  const modal = document.getElementById("quickViewModal");
  const overlay = document.getElementById("quickViewOverlay");
  if (modal) { modal.classList.remove("active"); modal.setAttribute("aria-hidden", "true"); }
  if (overlay) overlay.classList.remove("active");
  syncBodyScrollLock();
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
    lastFocusedElement = null;
  }
}

// =========================================================================
// 10. GUÍA DE TALLAS MODAL (ADULTOS & INFANTIL CON EDADES/MEDIDAS)
// =========================================================================

function openSizeGuide(initialDept = "mujer") {
  const modal = document.getElementById("sizeGuideModal");
  const overlay = document.getElementById("sizeGuideOverlay");
  if (!modal) return;

  switchSizeGuideTab(initialDept === "infantil" ? "infantil" : initialDept === "hombre" ? "hombre" : "mujer");

  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  if (overlay) overlay.classList.add("active");
  syncBodyScrollLock();
  const closeBtn = document.getElementById("closeSizeGuideBtn");
  if (closeBtn) closeBtn.focus();
}

function closeSizeGuide() {
  const modal = document.getElementById("sizeGuideModal");
  const overlay = document.getElementById("sizeGuideOverlay");
  if (modal) { modal.classList.remove("active"); modal.setAttribute("aria-hidden", "true"); }
  if (overlay) overlay.classList.remove("active");
  syncBodyScrollLock();
}

// Modal de información legal y políticas (reemplaza enlaces muertos # del footer)
const LEGAL_CONTENT = {
  privacidad: {
    sub: "AURA STUDIO · PRIVACIDAD",
    title: "Política de Privacidad",
    html: "<p>En <strong>AURA Studio</strong> tratamos tus datos personales exclusivamente para gestionar pedidos, envíos y comunicaciones a las que te hayas suscrito voluntariamente.</p><p>Nunca vendemos ni compartimos información de clientes con terceros con fines publicitarios. Podés solicitar la baja o eliminación de tus datos en cualquier momento escribiendo a <strong>concierge@aurastudio.com</strong>.</p>"
  },
  terminos: {
    sub: "AURA STUDIO · CONDICIONES",
    title: "Términos del Servicio",
    html: "<p>Todos los precios están expresados en dólares estadounidenses (<strong>USD</strong>). Los pedidos iguales o superiores a <strong>$75 USD</strong> cuentan con envío internacional sin cargo.</p><p>Aceptamos cambios y devoluciones dentro de los 30 días posteriores a la recepción, siempre que la prenda conserve su etiqueta y empaque original.</p>"
  },
  autenticidad: {
    sub: "AURA STUDIO · GARANTÍA",
    title: "Garantía de Autenticidad & Trazabilidad",
    html: "<p>Cada pieza de AURA Studio se confecciona en talleres auditados con fibras naturales certificadas (lino europeo, seda lavada, algodón Pima y cuero de curtido vegetal).</p><p>Nuestra joyería en oro 18K vermeil y relojería cuenta con certificación de materiales y garantía oficial de 2 años.</p>"
  }
};

function openLegalModal(topic) {
  const info = LEGAL_CONTENT[topic];
  const modal = document.getElementById("legalModal");
  const overlay = document.getElementById("legalOverlay");
  if (!info || !modal) return;

  const subEl = document.getElementById("legalModalSub");
  const titleEl = document.getElementById("legalModalTitle");
  const bodyEl = document.getElementById("legalModalBody");
  if (subEl) subEl.textContent = info.sub;
  if (titleEl) titleEl.textContent = info.title;
  if (bodyEl) bodyEl.innerHTML = info.html;

  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  if (overlay) overlay.classList.add("active");
  syncBodyScrollLock();
  document.getElementById("closeLegalBtn")?.focus();
}

function closeLegalModal() {
  const modal = document.getElementById("legalModal");
  const overlay = document.getElementById("legalOverlay");
  if (modal) { modal.classList.remove("active"); modal.setAttribute("aria-hidden", "true"); }
  if (overlay) overlay.classList.remove("active");
  syncBodyScrollLock();
}

function switchSizeGuideTab(tab) {
  document.querySelectorAll(".guide-tab-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.guideTab === tab);
  });
  document.querySelectorAll(".guide-table-pane").forEach(pane => {
    pane.classList.toggle("active", pane.id === `guide-pane-${tab}`);
  });
}

// =========================================================================
// 11. CARRITO DE COMPRAS & BOLSA DESLIZABLE (PERSISTENTE)
// =========================================================================

function addToCart(product, size, color, quantity = 1) {
  const existing = State.cart.find(item => item.id === product.id && item.size === size && item.color === color);
  if (existing) {
    existing.quantity += quantity;
  } else {
    State.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: size,
      color: color,
      department: product.departments[0],
      quantity: quantity
    });
  }
  safeWrite("aura_cart", State.cart);
  updateCartUI();
  openCart();
}

function updateCartQty(index, delta) {
  if (State.cart[index]) {
    State.cart[index].quantity += delta;
    if (State.cart[index].quantity <= 0) {
      State.cart.splice(index, 1);
    }
  }
  safeWrite("aura_cart", State.cart);
  updateCartUI();
}

function removeCartItem(index) {
  State.cart.splice(index, 1);
  safeWrite("aura_cart", State.cart);
  updateCartUI();
}

function updateCartUI() {
  const countBadge = document.getElementById("cartCount");
  const drawerCounter = document.getElementById("cartDrawerCounter");
  const container = document.getElementById("cartItemsContainer");
  const subtotalEl = document.getElementById("cartSubtotal");
  const finalTotalEl = document.getElementById("cartFinalTotal");
  const shippingEl = document.getElementById("cartShipping");
  const meterFill = document.getElementById("meterBarFill");
  const meterText = document.getElementById("shippingMeterText");
  const discountRow = document.getElementById("discountRow");
  const discountEl = document.getElementById("cartDiscount");

  const totalCount = State.cart.reduce((sum, item) => sum + item.quantity, 0);
  if (countBadge) countBadge.textContent = totalCount;
  if (drawerCounter) drawerCounter.textContent = `${totalCount} ${totalCount === 1 ? 'artículo' : 'artículos'}`;

  if (!container) return;

  if (State.cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty-message">
        <i class="fa-solid fa-bag-shopping"></i>
        <p>Tu bolsa de compras está vacía.</p>
        <span>Explora nuestras colecciones de Hombre, Mujer e Infantil.</span>
      </div>
    `;
    // Se reinicia TODO el resumen. Antes quedaban colgados el "GRATIS" del envío
    // y el descuento de una compra anterior aunque la bolsa estuviera vacía.
    if (subtotalEl) subtotalEl.textContent = formatUSD(0);
    if (finalTotalEl) finalTotalEl.textContent = formatUSD(0);
    if (shippingEl) shippingEl.textContent = "Calculado al pagar";
    if (meterFill) meterFill.style.width = "0%";
    if (meterText) meterText.innerHTML = `¡Te faltan <strong>${formatUSD(SHOP.freeShippingFrom)}</strong> para envío gratis!`;
    if (discountRow) discountRow.style.display = "none";
    return;
  }

  // Rehidrata precios e imágenes desde el catálogo vigente para evitar datos obsoletos de localStorage
  State.cart.forEach((item) => {
    const live = PRODUCTS.find((p) => p.id === item.id);
    if (live) {
      item.price = live.price;
      item.name = live.name;
      item.image = live.image;
    }
  });

  container.innerHTML = State.cart.map((item, idx) => `
    <div class="cart-item">
      <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" class="cart-item-img" loading="lazy">
      <div class="cart-item-details">
        <button type="button" class="cart-item-remove" data-cart-remove="${idx}" aria-label="Eliminar ${escapeHtml(item.name)}">&times;</button>
        <h4 class="cart-item-title">${escapeHtml(item.name)}</h4>
        <span class="cart-item-meta">${escapeHtml(String(item.department || "").toUpperCase())} • Talla: ${escapeHtml(item.size)} • ${escapeHtml(item.color)}</span>
        <div class="cart-item-bottom">
          <div class="qty-control">
            <button type="button" class="qty-btn" data-cart-qty="${idx}" data-delta="-1" aria-label="Quitar una unidad">-</button>
            <span class="qty-num">${item.quantity}</span>
            <button type="button" class="qty-btn" data-cart-qty="${idx}" data-delta="1" aria-label="Añadir una unidad">+</button>
          </div>
          <span class="cart-item-price">${formatUSD(item.price * item.quantity)}</span>
        </div>
      </div>
    </div>
  `).join("");

  // Aritmética exacta en centavos (evita desfasajes de $1 por redondeo visual)
  const subtotalCents = State.cart.reduce((sum, i) => sum + (Math.round(i.price * 100) * i.quantity), 0);
  const rawSubtotal = subtotalCents / 100;
  if (subtotalEl) subtotalEl.textContent = formatUSD(rawSubtotal);

  // Descuento
  let discountCents = 0;
  if (State.appliedDiscount > 0) {
    discountCents = Math.round(subtotalCents * (State.appliedDiscount / 100));
    if (discountEl) discountEl.textContent = `-${formatUSD(discountCents / 100)}`;
    if (discountRow) discountRow.style.display = "flex";
  } else {
    if (discountRow) discountRow.style.display = "none";
  }

  // Envío internacional gratis a partir del umbral definido en SHOP
  const thresholdCents = SHOP.freeShippingFrom * 100;
  const progress = Math.min(100, (subtotalCents / thresholdCents) * 100);
  if (meterFill) meterFill.style.width = `${progress}%`;

  let shippingCents = SHOP.flatShipping * 100;
  if (subtotalCents >= thresholdCents) {
    shippingCents = 0;
    if (shippingEl) shippingEl.textContent = "GRATIS";
    if (meterText) meterText.innerHTML = `🎉 <strong>¡Felicidades! Tienes Envío Internacional Gratuito</strong>`;
  } else {
    const diff = (thresholdCents - subtotalCents) / 100;
    if (shippingEl) shippingEl.textContent = `${formatUSD(SHOP.flatShipping)} USD`;
    if (meterText) meterText.innerHTML = `¡Te faltan <strong>${formatUSD(diff)}</strong> para envío gratis!`;
  }

  const finalTotalCents = (subtotalCents - discountCents) + shippingCents;
  if (finalTotalEl) finalTotalEl.textContent = formatUSD(finalTotalCents / 100);
}

// Los dos cajones comparten overlay: abrir uno cierra el otro para que no
// queden apilados (antes se superponían la bolsa y los favoritos).
function closeAllDrawers() {
  document.getElementById("cartDrawer")?.classList.remove("active");
  document.getElementById("wishlistDrawer")?.classList.remove("active");
  document.getElementById("cartOverlay")?.classList.remove("active");
  syncBodyScrollLock();
}

function toggleCart() {
  const drawer = document.getElementById("cartDrawer");
  if (!drawer) return;
  if (drawer.classList.contains("active")) { closeAllDrawers(); return; }
  openCart();
}

function openCart() {
  const drawer = document.getElementById("cartDrawer");
  const overlay = document.getElementById("cartOverlay");
  document.getElementById("wishlistDrawer")?.classList.remove("active");
  if (drawer) drawer.classList.add("active");
  if (overlay) overlay.classList.add("active");
  syncBodyScrollLock();
}

// Cupón de descuento
function applyCoupon() {
  const input = document.getElementById("couponInput");
  const msg = document.getElementById("couponMessage");
  if (!input || !msg) return;

  const code = input.value.trim().toUpperCase();

  // Campo vacío estando ya aplicado = retirar el cupón (antes no había forma de quitarlo).
  if (!code && State.appliedDiscount > 0) {
    State.appliedDiscount = 0;
    safeWrite("aura_discount", 0);
    msg.className = "coupon-message";
    msg.textContent = "Cupón retirado.";
    updateCartUI();
    return;
  }

  const value = SHOP.coupons[code];
  if (value) {
    State.appliedDiscount = value;
    safeWrite("aura_discount", value);
    msg.className = "coupon-message success";
    msg.textContent = `✓ ${value}% de descuento exclusivo aplicado`;
    showToast(`✨ Cupón ${code} aplicado correctamente`);
    updateCartUI();
  } else {
    State.appliedDiscount = 0;
    safeWrite("aura_discount", 0);
    msg.className = "coupon-message error";
    msg.textContent = "Código no válido. Usa AURA15";
    updateCartUI();
  }
}

// =========================================================================
// 12. FAVORITOS / WISHLIST (PERSISTENTE EN LOCALSTORAGE)
// =========================================================================

function toggleWishlist(productId) {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod) return;

  if (State.wishlist.has(productId)) {
    State.wishlist.delete(productId);
    showToast(`Eliminado de favoritos: ${prod.name}`);
  } else {
    State.wishlist.add(productId);
    showToast(`❤️ Guardado en tus favoritos: ${prod.name}`);
  }

  safeWrite("aura_wishlist", Array.from(State.wishlist));
  updateWishlistUI();
  refreshWishlistButton(productId);
}

function updateWishlistUI() {
  const countBadge = document.getElementById("wishlistCount");
  if (countBadge) countBadge.textContent = State.wishlist.size;

  const container = document.getElementById("wishlistItemsContainer");
  if (!container) return;

  if (State.wishlist.size === 0) {
    container.innerHTML = `
      <div class="cart-empty-message">
        <i class="fa-regular fa-heart"></i>
        <p>Aún no tienes piezas favoritas.</p>
        <span>Pulsa el icono de corazón en cualquier prenda para guardarla.</span>
      </div>
    `;
    return;
  }

  const favProducts = PRODUCTS.filter(p => State.wishlist.has(p.id));
  container.innerHTML = favProducts.map(p => `
    <div class="cart-item">
      <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" class="cart-item-img" loading="lazy">
      <div class="cart-item-details">
        <button type="button" class="cart-item-remove" data-wishlist="${p.id}" aria-label="Quitar de favoritos">&times;</button>
        <h4 class="cart-item-title">${escapeHtml(p.name)}</h4>
        <span class="cart-item-meta">${escapeHtml(p.departments[0].toUpperCase())} • ${escapeHtml(formatSubcatName(p.subcategory))}</span>
        <div class="cart-item-bottom">
          <span class="cart-item-price">${formatUSD(p.price)}</span>
          <button type="button" class="btn btn-sm btn-primary" data-quickview="${p.id}">Elegir Talla</button>
        </div>
      </div>
    </div>
  `).join("");
}

function toggleWishlistDrawer() {
  const drawer = document.getElementById("wishlistDrawer");
  const overlay = document.getElementById("cartOverlay");
  if (!drawer) return;
  if (drawer.classList.contains("active")) { closeAllDrawers(); return; }
  document.getElementById("cartDrawer")?.classList.remove("active");
  drawer.classList.add("active");
  if (overlay) overlay.classList.add("active");
  syncBodyScrollLock();
}

// =========================================================================
// 13. CONFIGURACIÓN DE EVENT LISTENERS Y BÚSQUEDA INTELIGENTE
// =========================================================================

function setupEventListeners() {
  // 1. Selector de Departamento en Cabecera & Botones de Sección
  document.querySelectorAll("[data-dept-trigger]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      applyDepartment(btn.dataset.deptTrigger);
      closeMegaMenu();
      const catSec = document.getElementById("catalogo");
      if (catSec) catSec.scrollIntoView({ behavior: "smooth" });
    });
  });

  // 2. Mega Menú Toggle
  //    BUG corregido: se comparaba e.target !== megaTrigger, así que al pulsar el
  //    icono o el texto DENTRO del botón el menú se abría y se cerraba al instante.
  const megaTrigger = document.getElementById("megaMenuTrigger");
  const megaMenu = document.getElementById("megaMenuDropdown");
  if (megaTrigger && megaMenu) {
    megaTrigger.setAttribute("aria-expanded", "false");
    megaTrigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = megaMenu.classList.toggle("active");
      megaTrigger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("click", (e) => {
      if (!megaMenu.contains(e.target) && !megaTrigger.contains(e.target)) {
        closeMegaMenu();
      }
    });
  }

  // 2-bis. Navegación declarativa del mega menú, migas y pie de página.
  //        Sustituye a los onclick en línea que manipulaban State a mano en el HTML.
  document.addEventListener("click", (e) => {
    const link = e.target.closest("[data-dept-link]");
    if (link) {
      e.preventDefault();
      const dept = link.dataset.deptLink;
      const subcat = link.dataset.subcat || "all";
      const segment = link.dataset.segment || "all";
      applyDepartment(dept, true, true, { subcat, segment });
      closeMegaMenu();
      scrollToSection("catalogo");
      return;
    }

    const legal = e.target.closest("[data-legal]");
    if (legal) {
      e.preventDefault();
      openLegalModal(legal.dataset.legal);
      return;
    }

    const scroller = e.target.closest("[data-scroll-to]");
    if (scroller) {
      e.preventDefault();
      closeMegaMenu();
      scrollToSection(scroller.dataset.scrollTo);
      return;
    }

    const guide = e.target.closest("[data-size-guide]");
    if (guide) {
      e.preventDefault();
      openSizeGuide(guide.dataset.sizeGuide);
      closeMegaMenu();
      return;
    }

    const drawerBtn = e.target.closest("[data-open-wishlist]");
    if (drawerBtn) {
      e.preventDefault();
      toggleWishlistDrawer();
    }
  });

  // 2-ter. Delegación de eventos del catálogo, cajones y fichas.
  //        Antes cada tarjeta llevaba onclick="..." con datos interpolados dentro
  //        del HTML: se rompía con comillas y obligaba a exponer todo en window.
  document.addEventListener("click", (e) => {
    const quick = e.target.closest("[data-quickview]");
    if (quick) { openQuickView(Number(quick.dataset.quickview)); return; }

    const wish = e.target.closest("[data-wishlist]");
    if (wish) { toggleWishlist(Number(wish.dataset.wishlist)); return; }

    const swatch = e.target.closest("[data-swatch]");
    if (swatch) { changeCardColor(swatch); return; }

    const rm = e.target.closest("[data-cart-remove]");
    if (rm) { removeCartItem(Number(rm.dataset.cartRemove)); return; }

    const qty = e.target.closest("[data-cart-qty]");
    if (qty) { updateCartQty(Number(qty.dataset.cartQty), Number(qty.dataset.delta)); return; }

    const reset = e.target.closest("[data-reset-filters]");
    if (reset) { resetAllFilters(); }
  });

  // 2-quinquies. Las tarjetas de departamento son clicables: ahora también
  //              responden a Enter y Espacio para quien navega con teclado.
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const card = e.target.closest('[role="link"][data-dept-link]');
    if (!card) return;
    e.preventDefault();
    card.click();
  });

  // 2-quater. Tecla Escape y Focus Trap en modales activos.
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (document.getElementById("legalModal")?.classList.contains("active")) { closeLegalModal(); return; }
      if (document.getElementById("sizeGuideModal")?.classList.contains("active")) { closeSizeGuide(); return; }
      if (document.getElementById("quickViewModal")?.classList.contains("active")) { closeQuickView(); return; }
      if (document.getElementById("cartDrawer")?.classList.contains("active") ||
          document.getElementById("wishlistDrawer")?.classList.contains("active")) { closeAllDrawers(); return; }
      closeMegaMenu();
      return;
    }

    if (e.key === "Tab") {
      const activeModal =
        document.querySelector("#legalModal.active") ||
        document.querySelector("#sizeGuideModal.active") ||
        document.querySelector("#quickViewModal.active");
      if (!activeModal) return;
      const focusables = activeModal.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // 3. Buscador Contextual y Alcance de Búsqueda
  const searchInput = document.getElementById("searchInput");
  const searchBtn = document.getElementById("searchBtn");
  const scopeToggleBtn = document.getElementById("searchScopeToggle");

  function execSearch(autoScroll = false) {
    if (!searchInput) return;
    let q = searchInput.value;
    // Normalizaciones tipográficas frecuentes
    q = q.replace(/\brelog\b/gi, "reloj")
      .replace(/\broap\b/gi, "ropa")
      .replace(/\bperufme\b/gi, "perfume");
    State.searchQuery = q.trim();

    // Las facetas también se recalculan: antes las tallas y colores se quedaban
    // con los del departamento y no coincidían con lo que mostraba la grilla.
    renderFacetedFilters();
    renderProducts();
    updateUrlHash("replace");

    if (autoScroll && State.searchQuery.length >= 2) scrollToSection("catalogo");
  }

  // Antirrebote: sin esto se lanzaba un repintado completo con skeletons por cada
  // tecla pulsada, lo que producía un parpadeo constante al escribir.
  let searchTimer = null;
  function debouncedSearch() {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => execSearch(false), 220);
  }

  if (searchInput) {
    searchInput.addEventListener("input", debouncedSearch);
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        clearTimeout(searchTimer);
        execSearch(true);
      }
      if (e.key === "Escape") {
        searchInput.value = "";
        clearTimeout(searchTimer);
        execSearch(false);
      }
    });
  }

  if (searchBtn) {
    searchBtn.addEventListener("click", (e) => {
      e.preventDefault();
      clearTimeout(searchTimer);
      execSearch(true);
    });
  }

  // Alternar entre buscar en este departamento o en toda la tienda
  if (scopeToggleBtn) {
    scopeToggleBtn.addEventListener("click", () => {
      // Elección manual: desactiva el escape automático.
      State.searchScope = State.searchScope === "department" ? "global" : "department";
      State.scopeAutoEscalated = false;
      syncScopeButton();
      renderFacetedFilters();
      renderProducts();
      updateUrlHash("replace");
    });
  }

  // 4. Deslizador de Precio en USD (con debounce y recálculo de facetas en cascada)
  const priceRange = document.getElementById("priceRange");
  const priceDisplay = document.getElementById("priceDisplay");
  let priceTimer = null;
  if (priceRange) {
    priceRange.addEventListener("input", (e) => {
      State.maxPrice = parseInt(e.target.value, 10);
      if (priceDisplay) priceDisplay.textContent = `$${State.maxPrice} USD`;
      clearTimeout(priceTimer);
      priceTimer = setTimeout(() => {
        renderFacetedFilters();
        renderProducts();
      }, 120);
    });
  }

  // 5. Selector de Ordenación
  const sortSelect = document.getElementById("sortSelect");
  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      State.sortBy = e.target.value;
      renderProducts();
    });
  }

  // 6. Drawers y Modales
  document.getElementById("cartTrigger")?.addEventListener("click", toggleCart);
  document.getElementById("closeCartBtn")?.addEventListener("click", closeAllDrawers);
  document.getElementById("cartOverlay")?.addEventListener("click", closeAllDrawers);

  document.getElementById("wishlistTrigger")?.addEventListener("click", toggleWishlistDrawer);
  document.getElementById("closeWishlistBtn")?.addEventListener("click", closeAllDrawers);

  document.getElementById("closeModalBtn")?.addEventListener("click", closeQuickView);
  document.getElementById("quickViewOverlay")?.addEventListener("click", closeQuickView);

  document.getElementById("closeSizeGuideBtn")?.addEventListener("click", closeSizeGuide);
  document.getElementById("sizeGuideOverlay")?.addEventListener("click", closeSizeGuide);

  document.getElementById("closeLegalBtn")?.addEventListener("click", closeLegalModal);
  document.getElementById("legalOverlay")?.addEventListener("click", closeLegalModal);

  // Pestañas de Guía de Tallas
  document.querySelectorAll(".guide-tab-btn").forEach(btn => {
    btn.addEventListener("click", () => switchSizeGuideTab(btn.dataset.guideTab));
  });

  // Cupón y Checkout
  document.getElementById("applyCouponBtn")?.addEventListener("click", applyCoupon);
  document.getElementById("couponInput")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); applyCoupon(); }
  });

  document.getElementById("checkoutBtn")?.addEventListener("click", async () => {
    if (State.cart.length === 0) {
      showToast("Tu bolsa está vacía.");
      return;
    }
    if (window.AuraDB && typeof window.AuraDB.isConfigured === "function" && window.AuraDB.isConfigured()) {
      try {
        const order = await window.AuraDB.createOrder({
          items: State.cart,
          discountPercent: State.appliedDiscount
        });
        showToast(`✨ Pedido registrado (#${order.id || "OK"}).`);
        return;
      } catch (err) {
        console.warn("AURA DB checkout:", err);
      }
    }
    // Modo demostración cuando aún no se conectaron credenciales de Supabase
    alert(`[MODO DEMOSTRACIÓN]\nTotal estimado: ${document.getElementById("cartFinalTotal")?.textContent}\n\nPara procesar pagos reales, configurá tus claves en db-client.js y ejecutá supabase/schema.sql.`);
  });

  // Aviso superior
  document.getElementById("closeAnnouncement")?.addEventListener("click", () => {
    const el = document.getElementById("announcementBar");
    if (el) el.style.display = "none";
  });

  // Newsletter
  document.getElementById("newsletterForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const input = document.getElementById("newsletterEmail");
    const email = input?.value?.trim();
    if (email && input.checkValidity()) {
      if (window.AuraDB && typeof window.AuraDB.subscribeNewsletter === "function") {
        await window.AuraDB.subscribeNewsletter(email).catch(() => {});
      }
      const fb = document.getElementById("newsletterSuccess");
      if (fb) fb.style.display = "block";
      input.value = "";
      showToast("✨ ¡Bienvenido(a) a AURA Studio! Código: AURA15");
    }
  });
}

function closeMegaMenu() {
  document.getElementById("megaMenuDropdown")?.classList.remove("active");
  document.getElementById("megaMenuTrigger")?.setAttribute("aria-expanded", "false");
}

function formatSubcatName(subcat) {
  const map = {
    trajes: "Trajes & Sastrería",
    camisas: "Camisas & Tops",
    pantalones: "Pantalones Sastre",
    calzado: "Calzado Artesanal",
    relojes: "Relojería",
    billeteras: "Marroquinería",
    perfumes: "Fragancias",
    accesorios: "Accesorios",
    vestidos: "Vestidos & Caídas",
    carteras: "Carteras & Bolsos",
    collares: "Joyería Fina",
    conjuntos: "Peleles & Conjuntos"
  };
  return map[subcat] || subcat;
}

// Alerta Toast
function showToast(msg) {
  const container = document.getElementById("toastContainer");
  if (!container) return;
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  toast.innerHTML = `<i class="fa-solid fa-check"></i> <span>${escapeHtml(msg)}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(-20px)";
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

// =========================================================================
// 14. API PÚBLICA
// Se expone explícitamente en window. Así la tienda sigue funcionando aunque
// el archivo se cargue como módulo o se pase por un empaquetador, y queda claro
// qué es superficie pública y qué es interno.
// =========================================================================

// Tema claro/oscuro (estilo copIA) y atajo "/" para el buscador
(function initThemeAndShortcuts() {
  const applyTheme = (theme) => {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("aura_theme", theme); } catch (_) {}
  };
  try {
    const saved = localStorage.getItem("aura_theme");
    if (saved === "dark" || saved === "light") applyTheme(saved);
  } catch (_) {}

  document.addEventListener("click", (e) => {
    const themeBtn = e.target.closest("#themeToggleBtn, #sidebarThemeToggle");
    if (themeBtn) {
      const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      applyTheme(current === "dark" ? "light" : "dark");
      return;
    }
    const filterBtn = e.target.closest("#toggleFiltersBtn, #sidebarFiltersToggle");
    if (filterBtn) {
      const panel = document.getElementById("advancedFiltersPanel");
      if (panel) {
        const isOpen = panel.classList.toggle("is-open");
        const mainBtn = document.getElementById("toggleFiltersBtn");
        if (mainBtn) mainBtn.setAttribute("aria-expanded", String(isOpen));
      }
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "")) {
      const input = document.getElementById("searchInput");
      if (input) {
        e.preventDefault();
        input.focus();
      }
    }
  });
})();

Object.assign(window, {
  applyDepartment,
  openQuickView,
  closeQuickView,
  openSizeGuide,
  closeSizeGuide,
  openLegalModal,
  closeLegalModal,
  toggleCart,
  toggleWishlistDrawer,
  toggleWishlist,
  updateCartQty,
  removeCartItem,
  applyCoupon,
  resetAllFilters,
  auditCatalog,
  imageReport,
  normalizeUnsplashUrl,
  getFilteredPool,
  getFacetPool,
  resolveSearchScope,
  bootAuraStudio,
  FALLBACK_IMG,
  State
});
