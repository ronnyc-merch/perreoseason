import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { STORE_CONFIG } from '../data/store';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'Catálogo', href: '#tienda' },
  { label: 'Concepto', href: '#edicion' },
  { label: 'El EP', href: '#sobre-mi' },
  { label: 'Envíos', href: '#envios' },
];

export function Header({ cartCount, onOpenCart }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#020508]/92 backdrop-blur-md border-b border-[#1B2A3D]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark echoing the EP cover art */}
        <a
          href="#inicio"
          className="font-display text-base sm:text-lg font-bold tracking-[0.22em] text-[#F0F6FC] whitespace-nowrap shrink-0"
        >
          {STORE_CONFIG.brandName}
        </a>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#8FA6BC]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#F0F6FC] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#56CCF2]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#020508] bg-[#56CCF2] hover:bg-[#7ED8F7] rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            aria-label={`Abrir carrito (${cartCount} artículos)`}
          >
            <ShoppingBag className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            <span>Carrito</span>
            <span className="tabular-nums opacity-85">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-[#F0F6FC] hover:bg-[#101A27] transition-colors shrink-0"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation dropdown */}
      {mobileOpen && (
        <nav
          aria-label="Navegación móvil"
          className="md:hidden border-t border-[#1B2A3D] bg-[#060B12] px-5 py-3 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-2.5 text-sm font-medium text-[#F0F6FC] border-b border-[#1B2A3D] last:border-b-0 whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
