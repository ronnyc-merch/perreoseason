import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { formatPrice, STORE_CONFIG } from '../data/store';
import type {
  CartItem,
  DeliveryMethod,
  OrderRecord,
  PaymentMethod,
  ShippingDetails,
} from '../types/store';
import { CapPreview } from './CapPreview';
import { SafeImage } from './SafeImage';
import { ShirtPreview } from './ShirtPreview';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
  onOrderComplete: (order: OrderRecord) => void;
}

type DrawerStep = 'cart' | 'checkout' | 'confirmation';

const PAYMENT_METHODS: PaymentMethod[] = [
  'Pago Móvil',
  'Zelle',
  'Efectivo $',
  'Por acordar',
];

const INITIAL_SHIPPING: ShippingDetails = {
  fullName: '',
  email: '',
  phone: '',
  paymentMethod: 'Pago Móvil',
  address: '',
  city: 'Caracas',
  postalCode: '',
  notes: '',
};

function buildWhatsAppMessage(order: OrderRecord): string {
  const lines: string[] = [];
  lines.push(`Hola Ronny C, quiero hacer un pedido de *${STORE_CONFIG.epTitle}*:`);
  lines.push(`Pedido: *#${order.orderNumber}*`);
  lines.push('');
  lines.push('*Productos:*');
  order.items.forEach((item) => {
    const variantText = item.variant.toLowerCase().includes('única')
      ? item.variant
      : `Talla ${item.variant}`;
    lines.push(
      `• ${item.quantity}x ${item.name} (${variantText}) — ${formatPrice(
        item.price * item.quantity
      )}`
    );
  });
  lines.push('');
  lines.push(`Subtotal: ${formatPrice(order.subtotal)}`);
  if (order.deliveryMethod === 'caracas') {
    const shippingLabel =
      order.shippingCost === 0
        ? 'Gratis (compra mayor a $80)'
        : `${formatPrice(order.shippingCost ?? STORE_CONFIG.standardShippingCost)} ref. (puede variar según zona)`;
    lines.push(`Entrega: Delivery Caracas — ${shippingLabel}`);
    lines.push(`*Total estimado: ${formatPrice(order.total)}*`);
  } else {
    lines.push('Entrega: Envío nacional — Costo por confirmar');
    lines.push(`*Subtotal (sin envío): ${formatPrice(order.subtotal)}*`);
  }
  lines.push(`Pago preferido: ${order.shipping.paymentMethod}`);
  lines.push('');
  lines.push('*Datos de entrega:*');
  lines.push(`Nombre: ${order.shipping.fullName}`);
  lines.push(`Teléfono: ${order.shipping.phone}`);
  if (order.shipping.email) {
    lines.push(`Correo: ${order.shipping.email}`);
  }
  lines.push(`Dirección / Zona: ${order.shipping.address}`);
  lines.push(`Ciudad: ${order.shipping.city}`);
  if (order.shipping.postalCode) {
    lines.push(`Referencia / CP: ${order.shipping.postalCode}`);
  }
  if (order.shipping.notes) {
    lines.push(`Notas: ${order.shipping.notes}`);
  }
  return lines.join('\n');
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onOrderComplete,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('cart');
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('caracas');
  const [shipping, setShipping] = useState<ShippingDetails>(INITIAL_SHIPPING);
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen && step === 'confirmation') {
      setStep('cart');
      setConfirmedOrder(null);
      setCopied(false);
    } else if (isOpen && step === 'checkout' && items.length === 0) {
      setStep('cart');
    }
  }, [isOpen, step, items.length]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const isCaracas = deliveryMethod === 'caracas';
  // Gratis en compras mayores a $80 en Caracas
  const qualifiesFreeCaracas = isCaracas && subtotal > STORE_CONFIG.freeShippingThreshold;
  const remainingForFreeShipping = Math.max(
    0,
    STORE_CONFIG.freeShippingThreshold - subtotal
  );
  const shippingCost: number | null = isCaracas
    ? items.length === 0 || qualifiesFreeCaracas
      ? 0
      : STORE_CONFIG.standardShippingCost
    : null;
  const total = subtotal + (shippingCost ?? 0);
  const shippingProgress = Math.min(
    100,
    Math.round((subtotal / STORE_CONFIG.freeShippingThreshold) * 100)
  );

  const handleMethodChange = (method: DeliveryMethod) => {
    setDeliveryMethod(method);
    setShipping((prev) => ({
      ...prev,
      city: method === 'caracas' ? 'Caracas' : prev.city === 'Caracas' ? '' : prev.city,
    }));
  };

  const handleCheckoutSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (
      !shipping.fullName.trim() ||
      !shipping.phone.trim() ||
      !shipping.address.trim() ||
      !shipping.city.trim() ||
      (!isCaracas && !shipping.postalCode.trim())
    ) {
      setFormError('Completa los campos obligatorios para armar tu pedido.');
      return;
    }

    if (
      shipping.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(shipping.email.trim())
    ) {
      setFormError('Revisa el correo electrónico o déjalo vacío.');
      return;
    }

    setFormError('');
    const orderNumber = `PS-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: OrderRecord = {
      orderNumber,
      createdAt: new Date().toLocaleDateString(STORE_CONFIG.locale, {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
      items: [...items],
      deliveryMethod,
      subtotal,
      shippingCost,
      total,
      shipping: {
        ...shipping,
        fullName: shipping.fullName.trim(),
        phone: shipping.phone.trim(),
        email: shipping.email.trim(),
        address: shipping.address.trim(),
        city: shipping.city.trim(),
        postalCode: shipping.postalCode.trim(),
        notes: shipping.notes.trim(),
      },
    };

    setConfirmedOrder(newOrder);
    setCopied(false);
    onOrderComplete(newOrder);
    onClearCart();
    setShipping(INITIAL_SHIPPING);
    setStep('confirmation');
  };

  const handleCopyMessage = async (message: string) => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const renderDeliverySelector = () => (
    <div
      role="radiogroup"
      aria-label="Modalidad de entrega"
      className="grid grid-cols-2 gap-1 p-1 bg-[#020508] border border-[#1B2A3D] rounded-lg"
    >
      <button
        type="button"
        role="radio"
        aria-checked={isCaracas}
        onClick={() => handleMethodChange('caracas')}
        className={`py-2 px-2.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
          isCaracas
            ? 'bg-[#56CCF2] text-[#020508]'
            : 'text-[#8FA6BC] hover:text-[#F0F6FC]'
        }`}
      >
        Delivery Caracas
      </button>
      <button
        type="button"
        role="radio"
        aria-checked={!isCaracas}
        onClick={() => handleMethodChange('national')}
        className={`py-2 px-2.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
          !isCaracas
            ? 'bg-[#56CCF2] text-[#020508]'
            : 'text-[#8FA6BC] hover:text-[#F0F6FC]'
        }`}
      >
        Envío nacional
      </button>
    </div>
  );

  const confirmedMessage = confirmedOrder ? buildWhatsAppMessage(confirmedOrder) : '';
  const whatsappUrl = confirmedOrder
    ? `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
        confirmedMessage
      )}`
    : '';

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Carrito de compra"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md h-full bg-[#060B12] border-l border-[#1B2A3D] flex flex-col shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Drawer header */}
        <div className="px-6 h-16 border-b border-[#1B2A3D] flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => {
                  setFormError('');
                  setStep('cart');
                }}
                aria-label="Volver al carrito"
                className="p-1.5 -ml-1.5 rounded-md text-[#8FA6BC] hover:text-[#F0F6FC] hover:bg-[#101A27] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            )}
            <h2 className="font-display text-lg font-semibold text-[#F0F6FC]">
              {step === 'cart' && 'Tu carrito'}
              {step === 'checkout' && 'Datos para tu pedido'}
              {step === 'confirmation' && 'Pedido listo'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar carrito"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md text-[#8FA6BC] hover:text-[#F0F6FC] hover:bg-[#101A27] transition-colors"
          >
            <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        {/* Cart step */}
        {step === 'cart' && (
          <>
            {items.length > 0 && (
              <div className="px-6 py-4 bg-[#0A111A] border-b border-[#1B2A3D] space-y-3 shrink-0">
                {renderDeliverySelector()}

                {isCaracas ? (
                  <div className="space-y-2">
                    <p className="text-xs text-[#F0F6FC] leading-relaxed">
                      {qualifiesFreeCaracas ? (
                        'Tu delivery en Caracas es gratis por compra mayor a $80.'
                      ) : subtotal === STORE_CONFIG.freeShippingThreshold ? (
                        <>
                          Estás en {formatPrice(STORE_CONFIG.freeShippingThreshold)}: agrega{' '}
                          <strong className="font-semibold text-[#56CCF2]">
                            $1 o más
                          </strong>{' '}
                          para delivery gratis en Caracas.
                        </>
                      ) : (
                        <>
                          Agrega más de{' '}
                          <strong className="font-semibold tabular-nums text-[#56CCF2]">
                            {formatPrice(remainingForFreeShipping)}
                          </strong>{' '}
                          para delivery gratis en Caracas. (Base:{' '}
                          {formatPrice(STORE_CONFIG.standardShippingCost)}, varía según zona.)
                        </>
                      )}
                    </p>
                    <div className="h-1.5 w-full bg-[#1B2A3D] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#56CCF2] transition-transform duration-300 origin-left"
                        style={{
                          transform: `scaleX(${
                            qualifiesFreeCaracas ? 1 : Math.min(0.98, shippingProgress / 100)
                          })`,
                        }}
                      />
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-[#8FA6BC] leading-relaxed">
                    Para envíos nacionales, el costo exacto se confirma por WhatsApp al realizar la compra.
                  </p>
                )}
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center gap-3 py-12">
                  <ShoppingBag
                    className="w-8 h-8 text-[#4F6882]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <p className="font-display text-lg font-semibold text-[#F0F6FC]">
                    Tu carrito está vacío
                  </p>
                  <p className="text-sm text-[#8FA6BC] max-w-[28ch]">
                    Explora la merch de Perreo Season y añade las piezas que quieras.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-2 px-5 py-2.5 text-sm font-semibold text-[#020508] bg-[#56CCF2] hover:bg-[#7ED8F7] rounded-md transition-colors whitespace-nowrap"
                  >
                    Ver catálogo
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#1B2A3D]">
                  {items.map((item) => (
                    <li key={item.key} className="py-4 first:pt-0 flex gap-4">
                      <div className="w-20 h-20 rounded-md bg-[#0A111A] border border-[#1B2A3D] overflow-hidden shrink-0">
                        {item.image ? (
                          <SafeImage
                            src={item.image}
                            alt={item.imageAlt}
                            fallbackTitle={item.name}
                            className="w-full h-full object-cover object-center"
                          />
                        ) : item.previewKind === 'cap' ? (
                          <CapPreview label={item.previewLabel || item.name} compact />
                        ) : (
                          <ShirtPreview
                            style={item.previewStyle}
                            label={item.previewLabel || item.name}
                            compact
                          />
                        )}
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="text-sm font-semibold text-[#F0F6FC] truncate">
                              {item.name}
                            </h3>
                            <p className="text-xs text-[#8FA6BC]">
                              {item.category} ·{' '}
                              {item.variant.toLowerCase().includes('única')
                                ? item.variant
                                : `Talla ${item.variant}`}
                            </p>
                          </div>
                          <span className="text-sm font-semibold text-[#F0F6FC] tabular-nums shrink-0">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          <div className="inline-flex items-center border border-[#1B2A3D] rounded-md bg-[#0A111A]">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.key, -1)}
                              aria-label={`Reducir cantidad de ${item.name}`}
                              className="w-8 h-8 inline-flex items-center justify-center text-[#F0F6FC] hover:bg-[#101A27] transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                            <span className="w-8 text-center text-xs font-medium tabular-nums text-[#F0F6FC]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.key, 1)}
                              aria-label={`Aumentar cantidad de ${item.name}`}
                              className="w-8 h-8 inline-flex items-center justify-center text-[#F0F6FC] hover:bg-[#101A27] transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={`Eliminar ${item.name}`}
                            className="inline-flex items-center gap-1 text-xs text-[#8FA6BC] hover:text-[#56CCF2] transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Quitar</span>
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-[#1B2A3D] bg-[#0A111A] space-y-4 shrink-0">
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between text-[#8FA6BC]">
                    <dt>Subtotal</dt>
                    <dd className="tabular-nums text-[#F0F6FC]">
                      {formatPrice(subtotal)}
                    </dd>
                  </div>
                  <div className="flex justify-between text-[#8FA6BC] gap-2">
                    <dt>{isCaracas ? 'Delivery Caracas' : 'Envío nacional'}</dt>
                    <dd className="tabular-nums text-[#F0F6FC] text-right">
                      {isCaracas
                        ? shippingCost === 0
                          ? 'Gratis'
                          : `${formatPrice(shippingCost ?? 5)} · ref.`
                        : 'Por confirmar'}
                    </dd>
                  </div>
                  <div className="flex justify-between text-base font-semibold text-[#F0F6FC] pt-2 border-t border-[#1B2A3D]">
                    <dt>{isCaracas ? 'Total estimado' : 'Subtotal a pagar'}</dt>
                    <dd className="tabular-nums">{formatPrice(total)}</dd>
                  </div>
                </dl>

                {isCaracas && shippingCost !== 0 && (
                  <p className="text-[11px] text-[#8FA6BC] leading-snug">
                    Tarifa base de {formatPrice(STORE_CONFIG.standardShippingCost)}; el monto final del delivery puede variar según la zona de Caracas.
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full py-3.5 px-6 text-sm font-semibold text-[#020508] bg-[#56CCF2] hover:bg-[#7ED8F7] rounded-md transition-colors min-h-[48px]"
                >
                  Continuar al pedido
                </button>
              </div>
            )}
          </>
        )}

        {/* Checkout step */}
        {step === 'checkout' && (
          <form
            onSubmit={handleCheckoutSubmit}
            className="flex-1 flex flex-col overflow-hidden"
            noValidate
          >
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {renderDeliverySelector()}

              <p className="text-xs text-[#8FA6BC] leading-relaxed bg-[#0A111A] border border-[#1B2A3D] rounded-md p-3.5">
                Al confirmar prepararemos el mensaje completo de tu pedido para que lo envíes directo por WhatsApp ({STORE_CONFIG.whatsappDisplay}) y cuadren pago y entrega.
              </p>

              {formError && (
                <p
                  role="alert"
                  className="text-xs font-medium text-[#FCA5A5] bg-[#450A0A]/50 border border-[#7F1D1D] rounded-md px-3 py-2.5"
                >
                  {formError}
                </p>
              )}

              <div className="space-y-1.5">
                <label
                  htmlFor="shipping-name"
                  className="block text-xs font-medium text-[#F0F6FC]"
                >
                  Nombre completo *
                </label>
                <input
                  id="shipping-name"
                  type="text"
                  required
                  value={shipping.fullName}
                  onChange={(e) =>
                    setShipping((prev) => ({ ...prev, fullName: e.target.value }))
                  }
                  placeholder="Tu nombre"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#0A111A] border border-[#1B2A3D] rounded-md text-[#F0F6FC] placeholder:text-[#627890] focus:border-[#56CCF2] focus:outline-none min-h-[42px]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label
                    htmlFor="shipping-phone"
                    className="block text-xs font-medium text-[#F0F6FC]"
                  >
                    Teléfono / WhatsApp *
                  </label>
                  <input
                    id="shipping-phone"
                    type="tel"
                    required
                    value={shipping.phone}
                    onChange={(e) =>
                      setShipping((prev) => ({ ...prev, phone: e.target.value }))
                    }
                    placeholder="0412-0000000"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#0A111A] border border-[#1B2A3D] rounded-md text-[#F0F6FC] placeholder:text-[#627890] focus:border-[#56CCF2] focus:outline-none min-h-[42px] tabular-nums"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="shipping-email"
                    className="block text-xs font-medium text-[#F0F6FC]"
                  >
                    Correo (opcional)
                  </label>
                  <input
                    id="shipping-email"
                    type="email"
                    value={shipping.email}
                    onChange={(e) =>
                      setShipping((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="correo@ejemplo.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#0A111A] border border-[#1B2A3D] rounded-md text-[#F0F6FC] placeholder:text-[#627890] focus:border-[#56CCF2] focus:outline-none min-h-[42px]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="block text-xs font-medium text-[#F0F6FC]">
                  Método de pago preferido
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {PAYMENT_METHODS.map((method) => {
                    const isSelected = shipping.paymentMethod === method;
                    return (
                      <button
                        key={method}
                        type="button"
                        onClick={() =>
                          setShipping((prev) => ({ ...prev, paymentMethod: method }))
                        }
                        className={`px-3 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap min-h-[38px] ${
                          isSelected
                            ? 'bg-[#56CCF2] text-[#020508] border-[#56CCF2]'
                            : 'bg-[#0A111A] text-[#F0F6FC] border-[#1B2A3D] hover:border-[#56CCF2]'
                        }`}
                      >
                        {method}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="shipping-address"
                  className="block text-xs font-medium text-[#F0F6FC]"
                >
                  {isCaracas
                    ? 'Zona / Dirección en Caracas *'
                    : 'Dirección o agencia de envío *'}
                </label>
                <input
                  id="shipping-address"
                  type="text"
                  required
                  value={shipping.address}
                  onChange={(e) =>
                    setShipping((prev) => ({ ...prev, address: e.target.value }))
                  }
                  placeholder={
                    isCaracas
                      ? 'Ej. Chacao, calle y referencia'
                      : 'Ej. Oficina MRW / Zoom o dirección'
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-[#0A111A] border border-[#1B2A3D] rounded-md text-[#F0F6FC] placeholder:text-[#627890] focus:border-[#56CCF2] focus:outline-none min-h-[42px]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label
                    htmlFor="shipping-city"
                    className="block text-xs font-medium text-[#F0F6FC]"
                  >
                    {isCaracas ? 'Ciudad *' : 'Ciudad / Estado *'}
                  </label>
                  <input
                    id="shipping-city"
                    type="text"
                    required
                    value={shipping.city}
                    onChange={(e) =>
                      setShipping((prev) => ({ ...prev, city: e.target.value }))
                    }
                    placeholder={isCaracas ? 'Caracas' : 'Ej. Valencia'}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#0A111A] border border-[#1B2A3D] rounded-md text-[#F0F6FC] placeholder:text-[#627890] focus:border-[#56CCF2] focus:outline-none min-h-[42px]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="shipping-postal"
                    className="block text-xs font-medium text-[#F0F6FC]"
                  >
                    {isCaracas ? 'Referencia (opcional)' : 'Código postal *'}
                  </label>
                  <input
                    id="shipping-postal"
                    type="text"
                    required={!isCaracas}
                    value={shipping.postalCode}
                    onChange={(e) =>
                      setShipping((prev) => ({ ...prev, postalCode: e.target.value }))
                    }
                    placeholder={isCaracas ? 'Ej. Frente a la plaza' : '0000'}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#0A111A] border border-[#1B2A3D] rounded-md text-[#F0F6FC] placeholder:text-[#627890] focus:border-[#56CCF2] focus:outline-none min-h-[42px] tabular-nums"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="shipping-notes"
                  className="block text-xs font-medium text-[#F0F6FC]"
                >
                  Notas del pedido (opcional)
                </label>
                <textarea
                  id="shipping-notes"
                  rows={2}
                  value={shipping.notes}
                  onChange={(e) =>
                    setShipping((prev) => ({ ...prev, notes: e.target.value }))
                  }
                  placeholder="Horario de entrega, punto de referencia o comentario"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#0A111A] border border-[#1B2A3D] rounded-md text-[#F0F6FC] placeholder:text-[#627890] focus:border-[#56CCF2] focus:outline-none resize-none"
                />
              </div>
            </div>

            <div className="px-6 py-5 border-t border-[#1B2A3D] bg-[#0A111A] space-y-3 shrink-0">
              <div className="flex justify-between text-xs text-[#8FA6BC]">
                <span>{isCaracas ? 'Delivery Caracas' : 'Envío nacional'}</span>
                <span className="tabular-nums text-[#F0F6FC]">
                  {isCaracas
                    ? shippingCost === 0
                      ? 'Gratis'
                      : `${formatPrice(shippingCost ?? 5)} (varía según zona)`
                    : 'Se confirma por WhatsApp'}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm font-semibold text-[#F0F6FC]">
                <span>{isCaracas ? 'Total estimado' : 'Subtotal (sin envío)'}</span>
                <span className="tabular-nums">{formatPrice(total)}</span>
              </div>
              <button
                type="submit"
                className="w-full py-3.5 px-6 text-sm font-semibold text-[#020508] bg-[#56CCF2] hover:bg-[#7ED8F7] rounded-md transition-colors min-h-[48px]"
              >
                Preparar pedido para WhatsApp
              </button>
            </div>
          </form>
        )}

        {/* Confirmation step */}
        {step === 'confirmation' && confirmedOrder && (
          <div className="flex-1 overflow-y-auto px-6 py-7 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#56CCF2]/15 text-[#56CCF2]">
                <CheckCircle2 className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
              </div>

              <div className="space-y-1.5">
                <h3 className="font-display text-2xl font-semibold text-[#F0F6FC]">
                  Pedido #{confirmedOrder.orderNumber} listo
                </h3>
                <p className="text-sm text-[#8FA6BC] leading-relaxed">
                  Toca el botón de abajo para enviarlo directo por WhatsApp a{' '}
                  <span className="text-[#F0F6FC] font-medium">
                    {STORE_CONFIG.whatsappDisplay}
                  </span>{' '}
                  con todos los detalles ya escritos.
                </p>
              </div>

              <div className="border-t border-b border-[#1B2A3D] py-4 space-y-2.5 text-sm">
                <div className="flex justify-between text-[#8FA6BC]">
                  <span>Modalidad</span>
                  <span className="text-[#F0F6FC]">
                    {confirmedOrder.deliveryMethod === 'caracas'
                      ? 'Delivery Caracas'
                      : 'Envío nacional'}
                  </span>
                </div>
                <div className="flex justify-between text-[#8FA6BC]">
                  <span>Pago</span>
                  <span className="text-[#F0F6FC]">
                    {confirmedOrder.shipping.paymentMethod}
                  </span>
                </div>
                <div className="flex justify-between text-[#8FA6BC]">
                  <span>Envío</span>
                  <span className="text-[#F0F6FC] tabular-nums">
                    {confirmedOrder.shippingCost === null
                      ? 'Por confirmar'
                      : confirmedOrder.shippingCost === 0
                        ? 'Gratis'
                        : `${formatPrice(confirmedOrder.shippingCost)} ref.`}
                  </span>
                </div>
                <div className="flex justify-between font-semibold text-[#F0F6FC] pt-2 border-t border-[#1B2A3D]">
                  <span>
                    {confirmedOrder.shippingCost === null
                      ? 'Subtotal'
                      : 'Total estimado'}
                  </span>
                  <span className="tabular-nums">
                    {formatPrice(confirmedOrder.total)}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 text-sm font-semibold text-[#020508] bg-[#56CCF2] hover:bg-[#7ED8F7] rounded-md transition-colors min-h-[48px]"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={2.25} aria-hidden="true" />
                <span>Enviar pedido por WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => handleCopyMessage(confirmedMessage)}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 text-sm font-medium text-[#F0F6FC] bg-[#0A111A] hover:bg-[#101A27] border border-[#1B2A3D] rounded-md transition-colors min-h-[44px]"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#56CCF2]" strokeWidth={2} aria-hidden="true" />
                    <span>Mensaje copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                    <span>Copiar mensaje</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 text-xs font-medium text-[#8FA6BC] hover:text-[#F0F6FC] transition-colors"
              >
                Volver a la tienda
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
