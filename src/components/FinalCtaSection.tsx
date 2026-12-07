import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { CLINIC_CONFIG, CLINIC_IMAGES } from '../config/clinic';
import { buildWhatsAppUrl, handleWhatsAppNavigation } from '../utils/tracking';
import { SafeImage } from './SafeImage';

export function FinalCtaSection() {
  const whatsappHref = buildWhatsAppUrl(
    CLINIC_CONFIG.messages.finalCta,
    'chamada_final',
    'geral'
  );

  return (
    <section className="relative bg-[#101010] text-[#FFFFFF] overflow-hidden border-t border-[#C5A77B]/25">
      {/* Iluminação dourada suave nas extremidades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[440px] h-[440px] rounded-full bg-radial from-[#C5A77B]/16 via-transparent to-transparent blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 w-[440px] h-[440px] rounded-full bg-radial from-[#E8D8BD]/12 via-transparent to-transparent blur-3xl"
      />

      {/* Imagem de fundo atmosférica alinhada à direita no desktop */}
      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center min-h-[460px] lg:min-h-[540px]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 lg:col-span-7 px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-24"
          >
            <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-[#C5A77B] mb-4">
              ATENDIMENTO PERSONALIZADO
            </p>

            <h2 className="font-serif text-[2.2rem] sm:text-[3rem] lg:text-[3.5rem] leading-[1.08] tracking-[-0.015em] font-normal text-[#FFFFFF] max-w-xl">
              O primeiro passo para{' '}
              <span className="italic font-medium text-[#E8D8BD]">
                um novo sorriso
              </span>{' '}
              começa aqui.
            </h2>

            <p className="mt-5 text-[15px] sm:text-[17px] leading-[1.65] font-light text-[#E8D8BD]/85 max-w-lg">
              Agende sua avaliação e descubra qual tratamento faz mais sentido para você.
            </p>

            <div className="mt-8">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleWhatsAppNavigation('chamada_final', 'geral')}
                className="group inline-flex items-center justify-center gap-3 px-8 py-4.5 text-[12px] sm:text-[13px] font-medium tracking-[0.14em] uppercase text-[#101010] gold-gradient-bg hover:brightness-105 shadow-[0_18px_48px_-12px_rgba(197,167,123,0.5)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8D8BD]"
              >
                <MessageCircle className="w-4 h-4 text-[#101010] transition-transform duration-200 group-hover:scale-105" strokeWidth={1.7} />
                <span>QUERO AGENDAR MINHA AVALIAÇÃO</span>
              </a>
            </div>

            <p className="mt-4 text-[12px] tracking-[0.06em] text-[#E8D8BD]/70">
              Atendimento em Rio Verde – GO.
            </p>
          </motion.div>

          {/* Fotografia da Dra. Roberta Martins integrada à composição escura */}
          <div className="lg:col-span-5 px-4 sm:px-6 lg:px-0 lg:pr-10 pb-12 lg:py-12">
            <div className="relative aspect-[3/4] max-h-[480px] w-full mx-auto overflow-hidden border border-[#C5A77B]/35 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 border border-[#E8D8BD]/40 z-10"
              />
              <SafeImage
                src={CLINIC_IMAGES.finalCtaPortrait}
                alt="Dra. Roberta Martins em atendimento odontológico em Rio Verde, Goiás"
                className="w-full h-full object-cover object-[55%_42%]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101010]/35 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
