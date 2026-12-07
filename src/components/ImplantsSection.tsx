import { useRef } from 'react';
import { Check, HeartHandshake, ShieldCheck, Sparkles } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { CLINIC_CONFIG, CLINIC_IMAGES } from '../config/clinic';
import { buildWhatsAppUrl, handleWhatsAppNavigation } from '../utils/tracking';
import { SafeImage } from './SafeImage';

const IMPLANT_BENEFITS = [
  {
    icon: ShieldCheck,
    text: 'Mais segurança ao sorrir',
  },
  {
    icon: Check,
    text: 'Melhora da função mastigatória',
  },
  {
    icon: Sparkles,
    text: 'Estética e naturalidade',
  },
  {
    icon: HeartHandshake,
    text: 'Mais qualidade de vida',
  },
];

const IMPLANT_TREATMENTS = [
  {
    number: '01.',
    label: 'Implante dentário unitário',
    detail: 'Reposição individual com coroa cerâmica personalizada.',
  },
  {
    number: '02.',
    label: 'Reabilitação com múltiplos implantes',
    detail: 'Equilíbrio funcional e harmonia para mais de um elemento.',
  },
  {
    number: '03.',
    label: 'Prótese protocolo sobre implantes',
    detail: 'Solução fixa para reabilitação total com estabilidade.',
  },
];

export function ImplantsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], ['-4%', '5%']);

  const whatsappHref = buildWhatsAppUrl(
    CLINIC_CONFIG.messages.implants,
    'implantes_section',
    'implantes'
  );

  return (
    <section
      id="implantes"
      ref={sectionRef}
      className="relative bg-[#101010] text-[#FFFFFF] py-20 sm:py-24 lg:py-28 overflow-hidden"
    >
      {/* Iluminação radial discreta em dourado champagne */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 w-[520px] h-[520px] rounded-full bg-radial from-[#C5A77B]/12 via-transparent to-transparent blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#C5A77B]/35 to-transparent"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Coluna Esquerda: Fotografia Editorial + Modalidades */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-[4/3] w-full bg-[#1C1C1C] overflow-hidden border border-[#C5A77B]/20"
            >
              <motion.div style={{ y: photoY }} className="w-full h-full">
                <SafeImage
                  src={CLINIC_IMAGES.implantsEditorial}
                  alt="Implante dentário em titânio e coroa cerâmica estética com acabamento de precisão"
                  darkSurface
                  className="w-full h-full object-cover scale-[1.06]"
                />
              </motion.div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101010]/65 via-transparent to-transparent"
              />
            </motion.div>

            {/* Área complementar sobre os tratamentos */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#1C1C1C]/80 border border-[#C5A77B]/20 p-6 sm:p-7"
            >
              <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#C5A77B] mb-4">
                Possibilidades em Implantodontia e Próteses
              </p>
              <div className="divide-y divide-[#FFFFFF]/10">
                {IMPLANT_TREATMENTS.map((item) => (
                  <div key={item.number} className="py-3 first:pt-0 last:pb-0 flex items-baseline gap-3">
                    <span className="font-serif text-sm text-[#C5A77B] tabular-nums shrink-0">
                      {item.number}
                    </span>
                    <div>
                      <h3 className="font-sans text-[14px] sm:text-[15px] font-medium text-[#FFFFFF] tracking-[0.01em]">
                        {item.label}
                      </h3>
                      <p className="text-[13px] text-[#E8D8BD]/70 mt-0.5 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Coluna Direita: Editorial & Conversão */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-[#C5A77B] mb-3">
                REABILITAÇÃO ORAL
              </p>

              <h2 className="font-serif text-[2.2rem] sm:text-[2.9rem] lg:text-[3.35rem] leading-[1.09] tracking-[-0.015em] font-normal text-[#FFFFFF]">
                Volte a sorrir{' '}
                <span className="italic font-medium text-[#E8D8BD]">sem medo.</span>
              </h2>

              <p className="mt-3 text-[17px] sm:text-[19px] font-serif italic text-[#C5A77B]">
                Implantes dentários
              </p>

              <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.7] font-light text-[#E8D8BD]/85 max-w-xl tracking-[0.01em]">
                A perda de um ou mais dentes pode comprometer a mastigação, a estética e a confiança ao sorrir. Os implantes dentários são uma alternativa de reabilitação oral que busca recuperar a função e a naturalidade do sorriso.
              </p>

              {/* Quatro benefícios potenciais */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {IMPLANT_BENEFITS.map((benefit, idx) => {
                  const Icon = benefit.icon;
                  return (
                    <motion.div
                      key={benefit.text}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.45, delay: idx * 0.06 }}
                      className="flex items-start gap-3.5 p-4 bg-[#1C1C1C]/55 border border-[#FFFFFF]/8"
                    >
                      <Icon className="w-5 h-5 text-[#C5A77B] shrink-0 mt-0.5" strokeWidth={1.4} />
                      <span className="text-[14px] font-normal text-[#FFFFFF]/95 leading-snug">
                        {benefit.text}
                      </span>
                    </motion.div>
                  );
                })}
              </div>

              {/* Botão de destaque em dourado champagne */}
              <div className="mt-9">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleWhatsAppNavigation('implantes_section', 'implantes')}
                  className="inline-flex items-center justify-center px-7 py-4 text-[12px] font-medium tracking-[0.13em] uppercase text-[#101010] gold-gradient-bg hover:brightness-105 shadow-[0_12px_36px_-10px_rgba(197,167,123,0.45)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8D8BD]"
                >
                  QUERO SABER MAIS SOBRE IMPLANTES
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
