import type { Product, ProductCategory, StoreConfig } from '../types/store';

/**
 * Configuración central de la tienda de merch de Ronny C — Perreo Season.
 * Cuando mandes las fotos reales de la gorra, descripciones finales,
 * envíos y redes sociales, actualizamos solo este archivo.
 */

const BASE_URL = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;
const assetUrl = (filename: string) => `${BASE_URL}assets/aistudio/${filename}`;

export const COVER_ART_PATH = assetUrl('IMG_8751_6a7f216b.jpeg');

export const STORE_CATEGORIES: ProductCategory[] = [
  'Todas',
  'Camisas',
  'Gorras',
];

export const STORE_CONFIG: StoreConfig = {
  brandName: 'RONNY C',
  epTitle: 'Perreo Season',
  currency: 'USD',
  locale: 'es-US',
  freeShippingThreshold: 80,
  standardShippingCost: 5,
  shippingTimeEstimate: 'Delivery en Caracas ($5 · varía según zona) y envíos nacionales',
  contactEmail: 'ronnycbookings@gmail.com',
  whatsappNumber: '584123652146',
  whatsappDisplay: '+58 412-365-2146',
  locationLabel: 'Caracas · Delivery y envíos nacionales',
  hero: {
    kicker: 'EP Oficial · Merch de temporada',
    title: 'Perreo Season',
    subtitle:
      'Merch oficial del EP de Ronny C: camisas oversized en negro y blanco y gorra Perreo Season con detalles en azul claro.',
    primaryCta: 'Ver catálogo',
    secondaryCta: 'Sobre el EP',
    image: COVER_ART_PATH,
    imageAlt: 'Portada oficial del EP Perreo Season de Ronny C',
    caption: 'Cover art oficial · Ronny C — Perreo Season',
  },
  about: {
    kicker: 'El concepto del EP',
    title: 'Un DROP de camisas nacido desde la capital del Perreo Season',
    paragraphs: [
      'Cada pieza de este drop traduce la atmósfera de Perreo Season directamente a la ropa: flow oscuro, contraste frío en azul claro y diseños pensados para llevar el sonido y concepto del EP a todos lados.',
      'Desde siempre yo he sido muy apasionado por la música del reggaeton y siento que este primer proyecto largo no podía ser de otra forma, si o si tenía que ser de perreo. El concepto es sencillo, 6 TRACKS de perreo que te transporten directo al mood de noche y ahora con la merch estamos llevándolo no solo en canciones si no a todos lados, lo que van a encontrar son camisas oversizes diseñadas de inicio a fin por mi y hechas especialmente para salir de noche, aunque se pueden usar en cualquier ambiente. Y algunas pueden traer sorpresas.',
    ],
    image: COVER_ART_PATH,
    imageAlt: 'Portada del EP Perreo Season de Ronny C con estética nocturna en negro y azul claro',
    caption: 'Identidad visual oficial de Perreo Season',
    notes: [
      {
        number: '01',
        title: 'Inspiración directa del EP',
        body: 'Cada diseño parte de la paleta negra y azul claro de la portada oficial de Perreo Season.',
      },
      {
        number: '02',
        title: 'Cortes de merch actual',
        body: 'Camisas oversized pensadas para caer con peso y aguantar noches de show y uso diario.',
      },
      {
        number: '03',
        title: 'Tiradas por drop',
        body: 'Producción organizada por lanzamientos para mantener cada pieza exclusiva de la temporada.',
      },
    ],
  },
  shippingPolicy: {
    summary:
      'Delivery en Caracas: $5 estándar (puede variar dependiendo de la zona). Gratis en compras mayores a $80. Para envíos nacionales, el costo se confirma al momento de realizar la compra.',
    returns:
      'Cambios de talla y devoluciones disponibles durante 14 días desde la entrega en prendas sin usar.',
  },
  socials: [
    { label: 'Instagram', href: 'https://instagram.com/ronnyc.oficial' },
    { label: 'WhatsApp', href: 'https://wa.me/584123652146' },
    {
      label: 'Spotify',
      href: 'https://open.spotify.com/artist/3vMqAwEuFxjj1U77wZpXeN?si=T2UPsMerT1a8hhlO3EScIw&utm_source=copy-link',
    },
    {
      label: 'YouTube',
      href: 'https://youtube.com/@ronnyc.official?si=WhRJuwR78hrlKTWJ',
    },
    {
      label: 'Apple Music',
      href: 'https://music.apple.com/us/artist/ronny-c/1813829666?l=es-MX',
    },
  ],
};

export const STORE_PRODUCTS: Product[] = [
  {
    id: 'camisa-perreo-season',
    slug: 'camisa-perreo-season',
    name: 'Camisa Perreo Season (Negra)',
    category: 'Camisas',
    edition: 'Drop 01 · Oversized',
    price: 35,
    image: assetUrl('B8AFB4EB-E74C-4862-8E98-87A3500292C8_afd36c95.jpeg'),
    imageAlt:
      'Camisa negra oversized Perreo Season frente: gráfico Open Till The Sun Comes Up en blanco y azul claro',
    images: [
      {
        src: assetUrl('B8AFB4EB-E74C-4862-8E98-87A3500292C8_afd36c95.jpeg'),
        alt: 'Camisa Perreo Season negra vista frontal: Open Till The Sun Comes Up con sol azul claro',
        label: 'Frente',
        fit: 'cover',
      },
      {
        src: assetUrl('25BF5B7C-34A9-4416-8C62-A5D471749A38_5bd65831.jpeg'),
        alt: 'Camisa Perreo Season negra espalda: 2Night We Don’t Go Home, código QR azul claro y tracklist del EP',
        label: 'Espalda',
        fit: 'cover',
      },
      {
        src: assetUrl('42EDEC91-CA1D-4959-98A0-7A43FA5B9C2B_3f20a668.jpeg'),
        alt: 'Camisa Perreo Season negra en modelo: vista completa de frente y espalda',
        label: 'En modelo',
        fit: 'contain',
      },
    ],
    previewKind: 'shirt',
    previewStyle: 'front-emblem',
    previewLabel: 'PS · Front',
    shortDescription:
      'Oversized negra con “Open Till The Sun Comes Up” al frente y tracklist con QR en la espalda.',
    description:
      'Pieza principal del drop Perreo Season. Al frente lleva “OPEN TILL THE SUN COMES UP” junto al emblema de la portada en azul claro y firma 2026 LA NEWAVE; en la espalda destaca “2NIGHT WE DON’T GO HOME”, el código QR “SCAN FOR THE SEASON” y el tracklist completo de los 6 temas del EP.',
    variants: ['S', 'M', 'L', 'XL'],
    variantLabel: 'Talla',
    details: [
      'Frente: “OPEN TILL THE SUN COMES UP” + emblema y sol en azul claro',
      'Espalda: “2NIGHT WE DON’T GO HOME” + QR escaneable del EP',
      'Tracklist oficial: Panty Rojo · Los Males · El Deseo · Limón y Teki · No Se Entera de Na’ · El Vueltón',
      'Corte oversized unisex en negro lavado',
    ],
    care: 'Lavar del revés en agua fría para conservar el tono negro y los detalles del estampado.',
    inStock: true,
    stockNote: 'Fotos oficiales · Disponible',
  },
  {
    id: 'camisa-perreo-season-blanca',
    slug: 'camisa-perreo-season-blanca',
    name: 'Camisa Perreo Season (Blanca)',
    category: 'Camisas',
    edition: 'Drop 01 · Oversized',
    price: 35,
    image: assetUrl('EB39D7D5-8E50-410B-BFF9-2FAFF84851AD_389d7f9f.jpeg'),
    imageAlt:
      'Camisa blanca oversized Perreo Season frente: gráfico Open Till The Sun Comes Up en negro y azul claro',
    images: [
      {
        src: assetUrl('EB39D7D5-8E50-410B-BFF9-2FAFF84851AD_389d7f9f.jpeg'),
        alt: 'Camisa Perreo Season blanca vista frontal: Open Till The Sun Comes Up con sol azul claro',
        label: 'Frente',
        fit: 'cover',
      },
      {
        src: assetUrl('7B9111C8-950C-4943-A1DA-518D0F46FF06_309fb29f.jpeg'),
        alt: 'Camisa Perreo Season blanca espalda: 2Night We Don’t Go Home, código QR azul claro y tracklist del EP',
        label: 'Espalda',
        fit: 'cover',
      },
      {
        src: assetUrl('269EE6E2-BA7E-494F-9362-D47E113A5538_2f5cbc75.jpeg'),
        alt: 'Camisa Perreo Season blanca en modelo: vista completa de frente y espalda',
        label: 'En modelo',
        fit: 'contain',
      },
    ],
    previewKind: 'shirt',
    previewStyle: 'chest-wordmark',
    previewLabel: 'RONNY C',
    shortDescription:
      'Oversized blanca con arte negro y azul claro, QR del EP y tracklist en la espalda.',
    description:
      'Versión blanca del diseño oficial de Perreo Season. Contraste limpio en tinta negra y azul claro con “OPEN TILL THE SUN COMES UP” al frente y “2NIGHT WE DON’T GO HOME”, código QR “SCAN FOR THE SEASON” y tracklist de los 6 temas en la espalda.',
    variants: ['S', 'M', 'L', 'XL'],
    variantLabel: 'Talla',
    details: [
      'Frente: “OPEN TILL THE SUN COMES UP” + emblema y sol en azul claro',
      'Espalda: “2NIGHT WE DON’T GO HOME” + QR escaneable del EP',
      'Tracklist oficial: Panty Rojo · Los Males · El Deseo · Limón y Teki · No Se Entera de Na’ · El Vueltón',
      'Corte oversized unisex en blanco',
    ],
    care: 'Lavar del revés en frío con colores similares y secar al aire para conservar el blanco y los detalles del estampado.',
    inStock: true,
    stockNote: 'Fotos oficiales · Disponible',
  },
  {
    id: 'gorra-perreo-season',
    slug: 'gorra-perreo-season',
    name: 'Gorra Perreo Season',
    category: 'Gorras',
    edition: 'Drop 01',
    price: 30,
    image: '',
    imageAlt: 'Vista previa de la gorra Perreo Season en negro y azul claro',
    previewKind: 'cap',
    previewLabel: 'GORRA PERREO SEASON',
    shortDescription:
      'Gorra oficial de Perreo Season. Fotos reales próximamente.',
    description:
      'Accesorio oficial del drop Perreo Season de Ronny C. Aquí pondremos las fotos oficiales, el color exacto y los detalles de bordado o ajuste apenas me los envíes.',
    variants: ['Talla única'],
    variantLabel: 'Ajuste',
    details: [
      'Gorra ajustable oficial del EP Perreo Season',
      'Estética alineada en negro y azul claro',
      'Foto oficial pendiente de subir',
    ],
    care: 'Limpiar suavemente a mano con agua fría y dejar secar a la sombra.',
    inStock: true,
    stockNote: 'Próximamente · Foto pendiente',
  },
];

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat(STORE_CONFIG.locale, {
    style: 'currency',
    currency: STORE_CONFIG.currency,
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
