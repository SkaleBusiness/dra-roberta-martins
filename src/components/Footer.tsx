import { Instagram, MapPin, Phone } from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinic';
import { buildWhatsAppUrl, handleWhatsAppNavigation } from '../utils/tracking';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onOpenPrivacy: () => void;
  onResetConsent: () => void;
}

export function Footer({ onOpenPrivacy, onResetConsent }: FooterProps) {
  const whatsappHref = buildWhatsAppUrl(CLINIC_CONFIG.messages.general, 'footer', 'geral');

  return (
    <footer className="bg-[#101010] text-[#FFFFFF] border-t border-[#C5A77B]/20 pt-14 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#FFFFFF]/10">
          {/* Coluna 1: Marca e Identificação Profissional */}
          <div className="md:col-span-5 space-y-4">
            <BrandMark tone="light" showSubtitle />
            <div className="pt-2 space-y-1 text-[13.5px] text-[#E8D8BD]/80 leading-relaxed">
              <p className="text-[#FFFFFF] font-medium">{CLINIC_CONFIG.professionalName}</p>
              <p>{CLINIC_CONFIG.croRegistry}</p>
              <p>
                {CLINIC_CONFIG.city} – {CLINIC_CONFIG.state}
              </p>
            </div>
          </div>

          {/* Coluna 2: Localização e Contato */}
          <div className="md:col-span-4 space-y-3 text-[13.5px] text-[#E8D8BD]/80">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#C5A77B] mb-3">
              Consultório e Contato
            </p>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#C5A77B] shrink-0 mt-0.5" strokeWidth={1.5} />
              <span>{CLINIC_CONFIG.addressLine}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#C5A77B] shrink-0" strokeWidth={1.5} />
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleWhatsAppNavigation('footer_phone', 'geral')}
                className="hover:text-[#FFFFFF] transition-colors"
              >
                WhatsApp: {CLINIC_CONFIG.whatsappDisplay}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Instagram className="w-4 h-4 text-[#C5A77B] shrink-0" strokeWidth={1.5} />
              <a
                href={CLINIC_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FFFFFF] transition-colors"
              >
                Instagram: {CLINIC_CONFIG.instagramHandle}
              </a>
            </div>
          </div>

          {/* Coluna 3: Navegação e Privacidade */}
          <div className="md:col-span-3 space-y-2.5 text-[13.5px] text-[#E8D8BD]/80">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#C5A77B] mb-3">
              Institucional
            </p>
            <ul className="space-y-2">
              <li>
                <a href="#implantes" className="hover:text-[#FFFFFF] transition-colors">
                  Implantes Dentários
                </a>
              </li>
              <li>
                <a href="#facetas" className="hover:text-[#FFFFFF] transition-colors">
                  Facetas em Resina
                </a>
              </li>
              <li>
                <a href="#resultados" className="hover:text-[#FFFFFF] transition-colors">
                  Casos Clínicos
                </a>
              </li>
              <li>
                <a href="#sobre" className="hover:text-[#FFFFFF] transition-colors">
                  Sobre a Dra. Roberta
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="hover:text-[#FFFFFF] transition-colors text-left cursor-pointer"
                >
                  Política de Privacidade
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onResetConsent}
                  className="hover:text-[#FFFFFF] transition-colors text-left cursor-pointer"
                >
                  Preferências de Cookies
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Créditos e Copyright */}
        <div className="pt-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-[12px] text-[#E8D8BD]/65">
          <p>© 2026 Roberta Martins Odontologia. Todos os direitos reservados.</p>
          <a
            href="https://www.instagram.com/skale.business/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Gestão de tráfego pago e desenvolvimento por Skale Business — Instagram"
            className="inline-flex flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-2.5 text-[#E8D8BD]/80 hover:text-[#FFFFFF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A77B]"
          >
            <span>Gestão de tráfego pago e desenvolvimento por Skale Business</span>
            <img
              src="/assets/aistudio/White_REd_Logo_Skale_e89ff7e1.png"
              alt="Skale Business"
              referrerPolicy="no-referrer"
              className="h-5 sm:h-6 w-auto object-contain shrink-0"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
