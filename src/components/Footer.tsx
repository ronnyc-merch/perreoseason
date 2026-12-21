import { STORE_CONFIG } from '../data/store';

export function Footer() {
  const { brandName, epTitle, shippingPolicy, shippingTimeEstimate, socials, contactEmail } =
    STORE_CONFIG;
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="envios"
      className="border-t border-[#1B2A3D] bg-[#020508]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#1B2A3D]">
          <div className="md:col-span-4 space-y-3">
            <a
              href="#inicio"
              className="font-display text-lg font-bold tracking-[0.22em] text-[#F0F6FC] inline-block"
            >
              {brandName}
            </a>
            <p className="text-sm text-[#8FA6BC] max-w-[36ch] leading-relaxed">
              Merch oficial del EP {epTitle}. Camisas diseñadas dentro de la estética nocturna del lanzamiento.
            </p>
          </div>

          <div className="md:col-span-5 space-y-3">
            <h3 className="text-sm font-semibold text-[#F0F6FC]">
              Envíos y devoluciones
            </h3>
            <p className="text-sm text-[#8FA6BC] leading-relaxed">
              {shippingPolicy.summary}
            </p>
            <p className="text-sm text-[#8FA6BC] leading-relaxed">
              {shippingPolicy.returns}
            </p>
            <p className="text-xs text-[#6B849C] pt-1">
              {shippingTimeEstimate}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-[#F0F6FC]">
              Escuchar y seguir
            </h3>
            <ul className="space-y-2 text-sm text-[#8FA6BC]">
              {socials.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noreferrer noopener' : undefined}
                    className="hover:text-[#56CCF2] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#8FA6BC]">
          <p>
            © {currentYear} {brandName} · {epTitle}. Todos los derechos reservados.
          </p>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>Pedidos y dudas:</span>
            <a
              href={`https://wa.me/${STORE_CONFIG.whatsappNumber}`}
              target="_blank"
              rel="noreferrer noopener"
              className="text-[#56CCF2] hover:underline tabular-nums"
            >
              WhatsApp {STORE_CONFIG.whatsappDisplay}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={`mailto:${contactEmail}`}
              className="text-[#56CCF2] hover:underline"
            >
              {contactEmail}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
