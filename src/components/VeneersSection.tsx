import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { CLINIC_CONFIG, CLINIC_IMAGES } from '../config/clinic';
import { buildWhatsAppUrl, handleWhatsAppNavigation } from '../utils/tracking';
import { SafeImage } from './SafeImage';

const VENEER_POSSIBILITIES = [
  {
    index: '01',
    title: 'Harmonização do formato dos dentes',
  },
  {
    index: '02',
    title: 'Correção de pequenas imperfeições estéticas',
  },
  {
    index: '03',
    title: 'Fechamento de determinados espaços',
  },
  {
    index: '04',
    title: 'Melhora da harmonia do sorriso',
  },
];

export function VeneersSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-4%', '5%']);

  const whatsappHref = buildWhatsAppUrl(
    CLINIC_CONFIG.messages.veneers,
    'facetas_section',
    'facetas'
  );

  return (
    <section
      id="facetas"
      ref={sectionRef}
      className="relative bg-[#FFFFFF] text-[#101010] py-20 sm:py-24 lg:py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Coluna Esquerda: Composição editorial distinta com linhas finas */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 order-2 lg:order-1"
          >
            <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-[#B99A6A] mb-3">
              ODONTOLOGIA ESTÉTICA
            </p>

            <h2 className="font-serif text-[2.2rem] sm:text-[2.9rem] lg:text-[3.35rem] leading-[1.09] tracking-[-0.015em] font-normal text-[#101010]">
              Um sorriso que{' '}
              <span className="italic font-medium text-[#B99A6A]">combina com você.</span>
            </h2>

            <p className="mt-3 text-[17px] sm:text-[19px] font-serif italic text-[#686868]">
              Facetas em resina
            </p>

            <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.7] font-normal text-[#686868] max-w-xl">
              As facetas em resina são uma alternativa estética que pode melhorar o formato, as proporções e a harmonia dos dentes, respeitando as características individuais de cada sorriso.
            </p>

            {/* Quatro possibilidades com estética arquitetônica limpa */}
            <div className="mt-8 border-t border-[#101010]/10">
              {VENEER_POSSIBILITIES.map((item, idx) => (
                <motion.div
                  key={item.index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="py-4 border-b border-[#101010]/10 flex items-center gap-5"
                >
                  <span className="font-serif text-sm text-[#C5A77B] tabular-nums shrink-0">
                    {item.index}
                  </span>
                  <span className="text-[15px] font-normal text-[#1C1C1C]">
                    {item.title}
                  </span>
                </motion.div>
              ))}
            </div>

            <p className="mt-5 text-[13px] text-[#686868]">
              Atendimento também voltado a facetas em porcelana e reabilitação estética personalizada em Rio Verde.
            </p>

            <div className="mt-8">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleWhatsAppNavigation('facetas_section', 'facetas')}
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 text-[12px] font-medium tracking-[0.13em] uppercase text-[#FFFFFF] bg-[#101010] hover:bg-[#1C1C1C] border border-[#C5A77B]/45 hover:border-[#C5A77B] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A77B]"
              >
                <span>QUERO SABER MAIS SOBRE FACETAS</span>
                <ArrowUpRight className="w-4 h-4 text-[#E8D8BD] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.6} />
              </a>
            </div>
          </motion.div>

          {/* Coluna Direita: Fotografia macro odontológica de sorriso natural */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              {/* Detalhe arquitetônico deslocado em bege champagne */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-5 -right-5 w-full h-full border border-[#C5A77B]/35 -z-0"
              />
              <div className="relative aspect-[4/3] w-full bg-[#F8F7F4] overflow-hidden shadow-[0_24px_60px_-20px_rgba(16,16,16,0.12)]">
                <motion.div style={{ y: imageY }} className="w-full h-full">
                  <SafeImage
                    src={CLINIC_IMAGES.veneersSmile}
                    alt="Fotografia macro de sorriso natural com textura realista e proporções dentárias equilibradas"
                    className="w-full h-full object-cover scale-[1.06]"
                  />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
