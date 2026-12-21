import { Plus, Search, X } from 'lucide-react';
import { formatPrice, STORE_CATEGORIES } from '../data/store';
import type { Product, ProductCategory } from '../types/store';
import { CapPreview } from './CapPreview';
import { SafeImage } from './SafeImage';
import { ShirtPreview } from './ShirtPreview';

interface ProductGridProps {
  products: Product[];
  selectedCategory: ProductCategory;
  searchQuery: string;
  onSelectCategory: (category: ProductCategory) => void;
  onSearchChange: (query: string) => void;
  onOpenProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export function ProductGrid({
  products,
  selectedCategory,
  searchQuery,
  onSelectCategory,
  onSearchChange,
  onOpenProduct,
  onQuickAdd,
}: ProductGridProps) {
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === 'Todas' || product.category === selectedCategory;
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const matchesSearch =
      normalizedQuery === '' ||
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.category.toLowerCase().includes(normalizedQuery) ||
      product.shortDescription.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });

  return (
    <section
      id="tienda"
      className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20 lg:py-24"
    >
      {/* Section heading and toolbar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#1B2A3D]">
        <div className="space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#F0F6FC]">
            Merch oficial del EP
          </h2>
          <p className="text-sm text-[#8FA6BC] max-w-[54ch]">
            Drop 01 de Perreo Season: camisas oversized en negro y blanco y gorra oficial del EP.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {/* Interactive category filter tabs */}
          <div
            role="tablist"
            aria-label="Filtrar camisas por corte o edición"
            className="inline-flex items-center gap-1 p-1 bg-[#0A111A] border border-[#1B2A3D] rounded-lg overflow-x-auto"
          >
            {STORE_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(category)}
                  className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[34px] ${
                    isActive
                      ? 'bg-[#56CCF2] text-[#020508]'
                      : 'text-[#8FA6BC] hover:text-[#F0F6FC]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Search input */}
          <div className="relative sm:w-56">
            <Search
              className="w-4 h-4 text-[#8FA6BC] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Buscar producto..."
              aria-label="Buscar producto"
              className="w-full pl-9 pr-8 py-2 text-sm bg-[#0A111A] border border-[#1B2A3D] rounded-lg text-[#F0F6FC] placeholder:text-[#627890] focus:border-[#56CCF2] focus:outline-none min-h-[42px]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Limpiar búsqueda"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#8FA6BC] hover:text-[#F0F6FC]"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Product count line */}
      <div className="py-5 flex items-center justify-between text-xs text-[#8FA6BC]">
        <span className="tabular-nums">
          {filteredProducts.length}{' '}
          {filteredProducts.length === 1 ? 'modelo en el drop' : 'modelos en el drop'}
        </span>
        {(selectedCategory !== 'Todas' || searchQuery.trim() !== '') && (
          <button
            type="button"
            onClick={() => {
              onSelectCategory('Todas');
              onSearchChange('');
            }}
            className="text-[#56CCF2] font-medium hover:underline whitespace-nowrap shrink-0"
          >
            Mostrar todas
          </button>
        )}
      </div>

      {/* Empty state */}
      {filteredProducts.length === 0 ? (
        <div className="py-20 text-center bg-[#0A111A] border border-[#1B2A3D] rounded-lg px-6">
          <p className="font-display text-lg font-semibold text-[#F0F6FC]">
            No encontramos camisas con ese filtro
          </p>
          <p className="mt-2 text-sm text-[#8FA6BC]">
            Prueba otra categoría o limpia la búsqueda para ver todo el drop.
          </p>
          <button
            type="button"
            onClick={() => {
              onSelectCategory('Todas');
              onSearchChange('');
            }}
            className="mt-5 px-5 py-2.5 text-sm font-semibold text-[#020508] bg-[#56CCF2] hover:bg-[#7ED8F7] rounded-md transition-colors whitespace-nowrap"
          >
            Ver todas las camisas
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col h-full transition-transform duration-200 ease-out hover:-translate-y-0.5"
            >
              {/* Product image or garment flat-sketch preview */}
              <div className="relative aspect-square w-full bg-[#0A111A] border border-[#1B2A3D] group-hover:border-[#56CCF2]/55 rounded-lg overflow-hidden transition-colors">
                <button
                  type="button"
                  onClick={() => onOpenProduct(product)}
                  className="block w-full h-full text-left focus-visible:outline-offset-[-2px]"
                  aria-label={`Ver detalles de ${product.name}`}
                >
                  {product.image ? (
                    <div className="relative w-full h-full bg-[#0D0E10]">
                      <SafeImage
                        src={product.image}
                        alt={product.imageAlt}
                        fallbackTitle={product.name}
                        className={`w-full h-full object-cover object-center transition-all duration-300 ease-out ${
                          product.images && product.images.length > 1
                            ? 'group-hover:opacity-0 group-hover:scale-[1.02]'
                            : 'group-hover:scale-[1.03]'
                        }`}
                      />
                      {product.images && product.images.length > 1 && (
                        <SafeImage
                          src={product.images[1].src}
                          alt={product.images[1].alt}
                          fallbackTitle={product.name}
                          className="absolute inset-0 w-full h-full object-cover object-center opacity-0 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:scale-[1.02]"
                        />
                      )}
                    </div>
                  ) : product.previewKind === 'cap' ? (
                    <CapPreview
                      label={product.previewLabel || product.name}
                      className="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <ShirtPreview
                      style={product.previewStyle}
                      label={product.previewLabel || product.name}
                      className="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  )}
                </button>

                {/* Quick-add button */}
                <button
                  type="button"
                  onClick={() => onQuickAdd(product)}
                  disabled={!product.inStock}
                  aria-label={`Añadir ${product.name} al carrito`}
                  className="absolute right-3 bottom-3 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#020508] bg-[#56CCF2] hover:bg-[#7ED8F7] rounded-md shadow-[0_6px_18px_rgba(0,0,0,0.45)] transition-all whitespace-nowrap opacity-100 lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100 min-h-[34px]"
                >
                  <Plus className="w-3.5 h-3.5" strokeWidth={2.25} aria-hidden="true" />
                  <span>Añadir</span>
                </button>
              </div>

              {/* Unboxed metadata and aligned baseline */}
              <div className="pt-4 flex flex-col flex-1 justify-between gap-2">
                <div className="space-y-1">
                  <p className="text-xs text-[#8FA6BC]">
                    <span>{product.category}</span>
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span>{product.edition}</span>
                  </p>
                  <h3 className="text-base font-semibold text-[#F0F6FC] leading-snug">
                    <button
                      type="button"
                      onClick={() => onOpenProduct(product)}
                      className="text-left hover:text-[#56CCF2] transition-colors"
                    >
                      {product.name}
                    </button>
                  </h3>
                  <p className="text-sm text-[#8FA6BC] line-clamp-2">
                    {product.shortDescription}
                  </p>
                </div>

                <div className="pt-2.5 flex items-center justify-between gap-2 border-t border-[#1B2A3D]">
                  <span className="text-[15px] font-semibold text-[#F0F6FC] tabular-nums">
                    {formatPrice(product.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenProduct(product)}
                    className="text-xs font-medium text-[#8FA6BC] hover:text-[#56CCF2] transition-colors whitespace-nowrap shrink-0"
                  >
                    Ver ficha
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
