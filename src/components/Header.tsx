import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CLINIC_CONFIG } from '../config/clinic';
import { buildWhatsAppUrl, handleWhatsAppNavigation } from '../utils/tracking';
import { BrandMark } from './BrandMark';

const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Implantes', href: '#implantes' },
  { label: 'Facetas', href: '#facetas' },
  { label: 'Resultados', href: '#resultados' },
  { label: 'Sobre mim', href: '#sobre' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappHref = buildWhatsAppUrl(CLINIC_CONFIG.messages.general, 'header', 'geral');

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F8F7F4]/90 backdrop-blur-md border-b border-[#C5A77B]/25 shadow-[0_8px_30px_-20px_rgba(16,16,16,0.18)]'
          : 'bg-[#F8F7F4]/70 backdrop-blur-sm border-b border-[#101010]/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-14 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zona 1: Marca */}
        <a
          href="#inicio"
          aria-label="Dra. Roberta Martins Odontologia – Início"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A77B] rounded-sm shrink-0"
        >
          <BrandMark tone="dark" />
        </a>

        {/* Zona 2: Links de navegação (Desktop) */}
        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-[13px] tracking-[0.04em] font-normal text-[#1C1C1C] hover:text-[#B99A6A] transition-colors whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A77B]"
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[1px] bg-[#C5A77B] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"
              />
            </a>
          ))}
        </nav>

        {/* Zona 3: Ação principal + toggle mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => handleWhatsAppNavigation('header', 'geral')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[11px] font-medium tracking-[0.14em] uppercase text-[#FFFFFF] bg-[#101010] hover:bg-[#1C1C1C] border border-[#C5A77B]/40 hover:border-[#C5A77B] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A77B]"
          >
            AGENDAR AVALIAÇÃO
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#101010] hover:text-[#B99A6A] transition-colors focus-visible:outline-2 focus-visible:outline-[#C5A77B]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Menu compacto para dispositivos móveis */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-[#FFFFFF] border-b border-[#C5A77B]/25 shadow-lg"
          >
            <nav aria-label="Menu móvel" className="max-w-7xl mx-auto px-5 py-5 flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 text-[15px] font-normal text-[#101010] border-b border-[#101010]/5 hover:text-[#B99A6A] transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleWhatsAppNavigation('header_mobile_menu', 'geral');
                }}
                className="mt-4 inline-flex items-center justify-center w-full py-3.5 px-6 text-[12px] font-medium tracking-[0.14em] uppercase text-[#101010] gold-gradient-bg transition-transform active:scale-[0.99]"
              >
                AGENDAR AVALIAÇÃO
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
