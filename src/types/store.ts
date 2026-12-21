export type ProductCategory = 'Todas' | 'Camisas' | 'Gorras';

export type ShirtPreviewStyle = 'front-emblem' | 'back-concept' | 'chest-wordmark' | 'blue-wash';

export type PreviewKind = 'shirt' | 'cap';

export interface ProductImage {
  src: string;
  alt: string;
  label: string;
  fit?: 'cover' | 'contain';
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Exclude<ProductCategory, 'Todas'>;
  edition: string;
  price: number;
  image: string;
  imageAlt: string;
  images?: ProductImage[];
  previewKind?: PreviewKind;
  previewStyle?: ShirtPreviewStyle;
  previewLabel?: string;
  shortDescription: string;
  description: string;
  variants: string[];
  variantLabel: string;
  details: string[];
  care: string;
  inStock: boolean;
  stockNote: string;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  category: Exclude<ProductCategory, 'Todas'>;
  variant: string;
  price: number;
  quantity: number;
  image: string;
  imageAlt: string;
  previewKind?: PreviewKind;
  previewStyle?: ShirtPreviewStyle;
  previewLabel?: string;
}

export type DeliveryMethod = 'caracas' | 'national';

export type PaymentMethod = 'Pago Móvil' | 'Zelle' | 'Efectivo $' | 'Por acordar';

export interface ShippingDetails {
  fullName: string;
  email: string;
  phone: string;
  paymentMethod: PaymentMethod;
  address: string;
  city: string;
  postalCode: string;
  notes: string;
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  items: CartItem[];
  deliveryMethod: DeliveryMethod;
  subtotal: number;
  shippingCost: number | null;
  total: number;
  shipping: ShippingDetails;
}

export interface StoreSocial {
  label: string;
  href: string;
}

export interface ProductionNote {
  number: string;
  title: string;
  body: string;
}

export interface StoreConfig {
  brandName: string;
  epTitle: string;
  currency: string;
  locale: string;
  freeShippingThreshold: number;
  standardShippingCost: number;
  shippingTimeEstimate: string;
  contactEmail: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  locationLabel: string;
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    image: string;
    imageAlt: string;
    caption: string;
  };
  about: {
    kicker: string;
    title: string;
    paragraphs: string[];
    image: string;
    imageAlt: string;
    caption: string;
    notes: ProductionNote[];
  };
  shippingPolicy: {
    summary: string;
    returns: string;
  };
  socials: StoreSocial[];
}
