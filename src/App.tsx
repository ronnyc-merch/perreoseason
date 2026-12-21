import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ProductGrid } from './components/ProductGrid';
import { STORE_PRODUCTS } from './data/store';
import type { CartItem, OrderRecord, Product, ProductCategory } from './types/store';

const CART_STORAGE_KEY = 'ronny_c_perreo_season_cart_v2';
const ORDERS_STORAGE_KEY = 'ronny_c_perreo_season_orders_v1';

function loadStoredCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('Todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>(loadStoredCart);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [cartItems]);

  useEffect(() => {
    const shouldLockScroll = Boolean(activeProduct) || isCartOpen;
    document.body.style.overflow = shouldLockScroll ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeProduct, isCartOpen]);

  useEffect(() => {
    if (!toastMessage) return;
    const timeoutId = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timeoutId);
  }, [toastMessage]);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (product: Product, variant: string) => {
    const key = `${product.id}__${variant}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          category: product.category,
          variant,
          price: product.price,
          quantity: 1,
          image: product.image,
          imageAlt: product.imageAlt,
          previewKind: product.previewKind,
          previewStyle: product.previewStyle,
          previewLabel: product.previewLabel,
        },
      ];
    });
    setToastMessage(`${product.name} (${variant}) añadida`);
  };

  const handleQuickAdd = (product: Product) => {
    handleAddToCart(product, product.variants[0] || 'M');
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleOrderComplete = (order: OrderRecord) => {
    try {
      const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
      const previous = raw ? JSON.parse(raw) : [];
      const updated = Array.isArray(previous) ? [order, ...previous].slice(0, 10) : [order];
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage errors gracefully
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#020508] text-[#F0F6FC]">
      <Header
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        <Hero />

        <ProductGrid
          products={STORE_PRODUCTS}
          selectedCategory={selectedCategory}
          searchQuery={searchQuery}
          onSelectCategory={setSelectedCategory}
          onSearchChange={setSearchQuery}
          onOpenProduct={setActiveProduct}
          onQuickAdd={handleQuickAdd}
        />

        <AboutSection />
      </main>

      <Footer />

      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onOrderComplete={handleOrderComplete}
      />

      {/* Non-intrusive add-to-cart confirmation toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-3 px-4 py-3 bg-[#0A111A] border border-[#56CCF2]/45 text-[#F0F6FC] text-sm rounded-lg shadow-[0_14px_36px_rgba(0,0,0,0.7)]"
        >
          <Check className="w-4 h-4 text-[#56CCF2] shrink-0" strokeWidth={2.25} aria-hidden="true" />
          <span className="truncate max-w-[240px]">{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsCartOpen(true);
            }}
            className="text-xs font-semibold text-[#56CCF2] hover:text-[#7ED8F7] underline underline-offset-2 whitespace-nowrap shrink-0"
          >
            Ver carrito
          </button>
        </div>
      )}
    </div>
  );
}
