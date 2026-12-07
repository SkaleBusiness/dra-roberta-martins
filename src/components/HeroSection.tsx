import { useRef } from 'react';
import { ArrowDownRight, MessageCircle } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { CLINIC_CONFIG, CLINIC_IMAGES } from '../config/clinic';
import { buildWhatsAppUrl, handleWhatsAppNavigation } from '../utils/tracking';
import { SafeImage } from './SafeImage';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);

  const whatsappHref = buildWhatsAppUrl(CLINIC_CONFIG.messages.general, 'hero', 'geral');

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative bg-[#F8F7F4] pt-20 pb-12 sm:pt-24 sm:pb-16 lg:pt-28 lg:pb-20 overflow-hidden"
    >
      {/* Elementos gráficos arquitetônicos minimalistas e iluminação champagne suave */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 w-[620px] h-[620px] rounded-full bg-radial from-[#E8D8BD]/35 via-[#C5A77B]/10 to-transparent blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[72px] h-[1px] bg-gradient-to-r from-transparent via-[#C5A77B]/25 to-transparent hidden lg:block"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Coluna Esquerda: Narrativa Editorial & Conversão Imediata */}
          <div className="lg:col-span-7 flex flex-col justify-center py-2 lg:py-8">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-[11px] sm:text-xs font-medium tracking-[0.24em] uppercase text-[#B99A6A] mb-4 sm:mb-5"
            >
              ODONTOLOGIA EM RIO VERDE – GO
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-[2.45rem] sm:text-[3.35rem] lg:text-[4.15rem] leading-[1.07] tracking-[-0.02em] font-normal text-[#101010] max-w-2xl"
            >
              Seu sorriso merece
              <br />
              uma{' '}
              <span className="italic font-medium text-[#B99A6A]">
                nova história.
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 sm:mt-7 max-w-xl space-y-3"
            >
              <p className="text-[16px] sm:text-[18px] leading-[1.6] font-light text-[#1C1C1C]">
                Implantes dentários e facetas em resina com planejamento individualizado, tecnologia e cuidado em cada detalhe.
              </p>
              <p className="text-[14px] sm:text-[15px] leading-[1.6] font-normal text-[#686868]">
                Recupere a confiança ao sorrir e descubra as possibilidades de tratamento para o seu sorriso.
              </p>
            </motion.div>

            {/* Botões de Ação: CTA principal de WhatsApp visível sem rolar a página */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 sm:mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4"
            >
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleWhatsAppNavigation('hero_primary', 'geral')}
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 text-[12px] font-medium tracking-[0.14em] uppercase text-[#FFFFFF] bg-[#101010] hover:bg-[#1C1C1C] border border-[#C5A77B]/50 hover:border-[#C5A77B] shadow-[0_12px_32px_-12px_rgba(16,16,16,0.38)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A77B]"
              >
                <MessageCircle className="w-4 h-4 text-[#E8D8BD] transition-transform duration-200 group-hover:scale-105" strokeWidth={1.6} />
                <span>AGENDAR MINHA AVALIAÇÃO</span>
              </a>

              <a
                href="#implantes"
                className="group inline-flex items-center justify-center gap-2 px-6 py-4 text-[12px] font-medium tracking-[0.12em] uppercase text-[#101010] bg-transparent hover:bg-[#F1E9DC]/60 border border-[#C5A77B]/45 hover:border-[#B99A6A] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A77B]"
              >
                <span>CONHECER OS TRATAMENTOS</span>
                <ArrowDownRight className="w-4 h-4 text-[#B99A6A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" strokeWidth={1.6} />
              </a>
            </motion.div>

            {/* Nota discreta de localização */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="mt-5 pt-4 border-t border-[#C5A77B]/20 max-w-md flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] tracking-[0.04em] text-[#686868]"
            >
              <span>Atendimento em Rio Verde – Goiás.</span>
              <span aria-hidden="true" className="text-[#C5A77B]">·</span>
              <span>Implantes, Facetas e Reabilitação Oral</span>
            </motion.div>
          </div>

          {/* Coluna Direita: Retrato Editorial da Dra. Roberta Martins */}
          <div className="lg:col-span-5 flex">
            <motion.div
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full min-h-[380px] sm:min-h-[480px] lg:min-h-[560px] bg-[#F1E9DC] overflow-hidden shadow-[0_28px_70px_-24px_rgba(16,16,16,0.16)]"
            >
              {/* Moldura fina dourada interna */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 sm:inset-4 border border-[#E8D8BD]/55 z-10"
              />
              <motion.div style={{ y: imageY }} className="w-full h-full">
                <SafeImage
                  src={CLINIC_IMAGES.heroPortrait}
                  alt="Dra. Roberta Martins sorrindo em consultório odontológico elegante em Rio Verde – GO"
                  priority
                  className="w-full h-full object-cover object-[50%_18%] scale-[1.04]"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
