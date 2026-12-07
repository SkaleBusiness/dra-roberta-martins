import { motion } from 'motion/react';
import { CLINIC_CONFIG, CLINIC_IMAGES } from '../config/clinic';
import { buildWhatsAppUrl, handleWhatsAppNavigation } from '../utils/tracking';
import { SafeImage } from './SafeImage';

const PILLARS = [
  {
    number: '01',
    title: 'Atendimento humanizado',
    description: 'Escuta atenta, acolhimento e clareza em todas as conversas sobre o seu tratamento.',
  },
  {
    number: '02',
    title: 'Planejamento individualizado',
    description: 'Cada sorriso possui anatomia e expectativas próprias, avaliadas com critério clínico.',
  },
  {
    number: '03',
    title: 'Cuidado em cada etapa',
    description: 'Acompanhamento próximo desde a avaliação inicial até os controles pós-tratamento.',
  },
  {
    number: '04',
    title: 'Saúde, função e estética',
    description: 'Equilíbrio entre mastigação confortável, longevidade biológica e naturalidade.',
  },
];

export function AboutSection() {
  const whatsappHref = buildWhatsAppUrl(CLINIC_CONFIG.messages.about, 'sobre_mim', 'geral');

  return (
    <section
      id="sobre"
      className="relative bg-[#FFFFFF] text-[#101010] py-20 sm:py-24 lg:py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Coluna Esquerda: Fotografia no consultório */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="relative w-full min-h-[400px] sm:min-h-[500px] bg-[#F8F7F4] overflow-hidden shadow-[0_24px_60px_-24px_rgba(16,16,16,0.14)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 border border-[#E8D8BD]/60 z-10"
              />
              <SafeImage
                src={CLINIC_IMAGES.aboutPortrait}
                alt="Dra. Roberta Martins em seu consultório odontológico analisando planejamento clínico em Rio Verde – Goiás"
                className="w-full h-full object-cover object-[50%_28%]"
              />
            </div>
          </motion.div>

          {/* Coluna Direita: História, Pilares e Credencial */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-[#B99A6A] mb-3">
              CONHEÇA SUA DENTISTA
            </p>

            <h2 className="font-serif text-[2.2rem] sm:text-[2.9rem] lg:text-[3.35rem] leading-[1.09] tracking-[-0.015em] font-normal text-[#101010]">
              Dra. Roberta Martins
            </h2>

            <p className="mt-2 text-[17px] sm:text-[19px] font-serif italic text-[#B99A6A]">
              Prótese dentária, ortodontia, implantes e estética do sorriso.
            </p>

            <div className="mt-6 space-y-4 text-[15px] sm:text-[16px] leading-[1.7] text-[#686868] max-w-2xl">
              <p className="text-[#1C1C1C]">
                Acredito que cuidar de um sorriso é cuidar também da saúde, da autoestima e da qualidade de vida.
              </p>
              <p>
                Meu trabalho é oferecer um atendimento humanizado, com planejamento individualizado e atenção a cada detalhe, buscando soluções que respeitem as necessidades e características de cada paciente.
              </p>
              <p>
                Minha atuação abrange prótese dentária, ortodontia, reabilitação oral, implantes dentários e facetas em resina e porcelana — realizando cada tratamento com excelência, precisão clínica e foco na recuperação da estética e da funcionalidade do sorriso.
              </p>
            </div>

            {/* Quatro pilares de atendimento */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 pt-7 border-t border-[#101010]/10">
              {PILLARS.map((pillar) => (
                <div key={pillar.number} className="flex flex-col">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-serif text-xs text-[#C5A77B] tabular-nums">
                      {pillar.number}.
                    </span>
                    <h3 className="text-[15px] font-medium text-[#101010]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-[#686868]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Campo editável preparado para o CRO-GO após confirmação */}
            <p className="mt-6 pt-5 border-t border-[#C5A77B]/25 text-[12.5px] tracking-[0.04em] text-[#686868]">
              {CLINIC_CONFIG.croRegistry}
            </p>

            <div className="mt-7">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleWhatsAppNavigation('sobre_mim', 'geral')}
                className="inline-flex items-center justify-center px-7 py-4 text-[12px] font-medium tracking-[0.13em] uppercase text-[#FFFFFF] bg-[#101010] hover:bg-[#1C1C1C] border border-[#C5A77B]/45 hover:border-[#C5A77B] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A77B]"
              >
                AGENDE UMA AVALIAÇÃO COMIGO
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
