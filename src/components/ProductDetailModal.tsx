import { useEffect, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { formatPrice, STORE_CONFIG } from '../data/store';
import type { Product, ProductImage } from '../types/store';
import { CapPreview } from './CapPreview';
import { SafeImage } from './SafeImage';
import { ShirtPreview } from './ShirtPreview';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, variant: string) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [selectedVariant, setSelectedVariant] = useState('');
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants[0] ?? '');
      setActiveImageIndex(0);
      setJustAdded(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const gallery: ProductImage[] =
    product.images && product.images.length > 0
      ? product.images
      : product.image
        ? [{ src: product.image, alt: product.imageAlt, label: 'Principal', fit: 'cover' }]
        : [];

  const currentImage = gallery[activeImageIndex] ?? gallery[0];
  const hasMultipleImages = gallery.length > 1;

  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % gallery.length);
  };

  const handleAdd = () => {
    onAddToCart(product, selectedVariant || product.variants[0] || 'Única');
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-[#060B12] rounded-t-xl sm:rounded-xl shadow-[0_32px_90px_rgba(0,0,0,0.85)] border border-[#1B2A3D]"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar ficha de camisa"
          className="absolute top-4 right-4 z-20 inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#0A111A]/90 hover:bg-[#101A27] text-[#F0F6FC] border border-[#1B2A3D] transition-colors"
        >
          <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left interactive gallery column */}
          <div className="md:col-span-6 bg-[#070A0E] border-b md:border-b-0 md:border-r border-[#1B2A3D] flex flex-col">
            <div className="relative aspect-square w-full overflow-hidden bg-[#0D0E10]">
              {currentImage ? (
                <SafeImage
                  src={currentImage.src}
                  alt={currentImage.alt}
                  loading="eager"
                  fallbackTitle={product.name}
                  className={`w-full h-full object-center ${
                    currentImage.fit === 'contain' ? 'object-contain bg-[#03060A]' : 'object-cover'
                  }`}
                />
              ) : product.previewKind === 'cap' ? (
                <CapPreview label={product.previewLabel || product.name} />
              ) : (
                <ShirtPreview
                  style={product.previewStyle}
                  label={product.previewLabel || product.name}
                />
              )}

              {hasMultipleImages && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevImage}
                    aria-label="Foto anterior"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#020508]/80 hover:bg-[#020508] text-[#F0F6FC] border border-[#1B2A3D] transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextImage}
                    aria-label="Siguiente foto"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#020508]/80 hover:bg-[#020508] text-[#F0F6FC] border border-[#1B2A3D] transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {hasMultipleImages && (
              <div className="p-3 bg-[#060B12] border-t border-[#1B2A3D] grid grid-cols-3 gap-2.5">
                {gallery.map((img, index) => {
                  const isActive = index === activeImageIndex;
                  return (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setActiveImageIndex(index)}
                      aria-label={`Ver foto: ${img.label}`}
                      aria-pressed={isActive}
                      className={`group flex flex-col gap-1.5 text-left rounded-md p-1 border transition-colors ${
                        isActive
                          ? 'border-[#56CCF2] bg-[#0A111A]'
                          : 'border-[#1B2A3D] hover:border-[#56CCF2]/50 bg-transparent'
                      }`}
                    >
                      <div className="aspect-square w-full overflow-hidden rounded bg-[#03060A]">
                        <SafeImage
                          src={img.src}
                          alt={img.alt}
                          fallbackTitle={img.label}
                          className={`w-full h-full object-center ${
                            img.fit === 'contain' ? 'object-contain' : 'object-cover'
                          }`}
                        />
                      </div>
                      <span
                        className={`px-1 pb-0.5 text-[11px] font-medium truncate ${
                          isActive ? 'text-[#56CCF2]' : 'text-[#8FA6BC]'
                        }`}
                      >
                        {img.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right contiguous purchase module */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col gap-6">
            <div className="space-y-2 pr-10">
              <p className="text-xs text-[#8FA6BC]">
                <span className="text-[#56CCF2]">{product.category}</span>
                <span className="mx-1.5" aria-hidden="true">
                  ·
                </span>
                <span>{product.edition}</span>
              </p>
              <h2
                id="product-modal-title"
                className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#F0F6FC]"
              >
                {product.name}
              </h2>
              <p className="text-xl font-semibold text-[#F0F6FC] tabular-nums pt-1">
                {formatPrice(product.price)}
              </p>
            </div>

            <p className="text-sm sm:text-[15px] leading-[1.65] text-[#8FA6BC]">
              {product.description}
            </p>

            {/* Size selector */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#F0F6FC]">
                  {product.variantLabel}
                </span>
                <span className="text-[#8FA6BC]">{product.stockNote}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => {
                  const isSelected = selectedVariant === variant;
                  return (
                    <button
                      key={variant}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      className={`px-4 py-2 text-sm font-medium rounded-md border transition-colors whitespace-nowrap min-h-[42px] ${
                        isSelected
                          ? 'bg-[#56CCF2] text-[#020508] border-[#56CCF2]'
                          : 'bg-[#0A111A] text-[#F0F6FC] border-[#1B2A3D] hover:border-[#56CCF2]'
                      }`}
                    >
                      {variant}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Primary purchase CTA */}
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={handleAdd}
                disabled={!product.inStock}
                className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-md transition-colors min-h-[48px] ${
                  justAdded
                    ? 'bg-[#7ED8F7] text-[#020508]'
                    : 'bg-[#56CCF2] hover:bg-[#7ED8F7] text-[#020508]'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" strokeWidth={2.25} aria-hidden="true" />
                    <span>Añadida al carrito</span>
                  </>
                ) : (
                  <span className="tabular-nums">
                    Añadir al carrito · {formatPrice(product.price)}
                  </span>
                )}
              </button>
              <p className="text-xs text-[#8FA6BC] leading-relaxed">
                Delivery Caracas: {formatPrice(STORE_CONFIG.standardShippingCost)} (puede variar según zona) · Gratis en compras mayores a {formatPrice(STORE_CONFIG.freeShippingThreshold)}. Envíos nacionales se confirman al realizar la compra.
              </p>
            </div>

            {/* Details and care */}
            <div className="pt-5 border-t border-[#1B2A3D] space-y-5">
              <div className="space-y-2">
                <h3 className="text-xs font-semibold text-[#F0F6FC] tracking-wide">
                  Detalles de la prenda
                </h3>
                <ul className="space-y-1.5 text-sm text-[#8FA6BC]">
                  {product.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 w-1 h-1 rounded-full bg-[#56CCF2] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-xs font-semibold text-[#F0F6FC] tracking-wide">
                  Cuidado
                </h3>
                <p className="text-sm text-[#8FA6BC] leading-relaxed">
                  {product.care}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
