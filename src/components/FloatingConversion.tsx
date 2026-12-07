import { MessageCircle } from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinic';
import { buildWhatsAppUrl, handleWhatsAppNavigation } from '../utils/tracking';

export function FloatingConversion() {
  const desktopHref = buildWhatsAppUrl(
    CLINIC_CONFIG.messages.general,
    'floating_desktop',
    'geral'
  );
  const mobileHref = buildWhatsAppUrl(
    CLINIC_CONFIG.messages.general,
    'mobile_bottom_bar',
    'geral'
  );

  return (
    <>
      {/* Botão flutuante discreto para Desktop e Tablet */}
      <a
        href={desktopHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar avaliação pelo WhatsApp"
        onClick={() => handleWhatsAppNavigation('floating_desktop', 'geral')}
        className="hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 px-5 py-3.5 bg-[#101010]/95 backdrop-blur-md text-[#FFFFFF] border border-[#C5A77B]/60 hover:border-[#E8D8BD] shadow-[0_18px_40px_-12px_rgba(16,16,16,0.5)] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A77B]"
      >
        <MessageCircle className="w-4 h-4 text-[#E8D8BD]" strokeWidth={1.7} />
        <span className="text-[11px] font-medium tracking-[0.14em] uppercase whitespace-nowrap">
          WhatsApp
        </span>
      </a>

      {/* Barra fixa inferior exclusiva para celular (respeita limite de <= 15% da viewport com o header) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#101010]/95 backdrop-blur-md border-t border-[#C5A77B]/35 px-4 py-2">
        <a
          href={mobileHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => handleWhatsAppNavigation('mobile_bottom_bar', 'geral')}
          className="flex items-center justify-center gap-2.5 w-full h-10 gold-gradient-bg text-[#101010] text-[11px] font-semibold tracking-[0.14em] uppercase whitespace-nowrap active:scale-[0.99] transition-transform"
        >
          <MessageCircle className="w-4 h-4 text-[#101010]" strokeWidth={1.8} />
          <span>AGENDAR PELO WHATSAPP</span>
        </a>
      </div>
    </>
  );
}
