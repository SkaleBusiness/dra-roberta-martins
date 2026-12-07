import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { CLINICAL_CASES, CLINIC_CONFIG, CaseCategory } from '../config/clinic';
import { buildWhatsAppUrl, handleWhatsAppNavigation, trackEvent } from '../utils/tracking';
import { BeforeAfterSlider } from './BeforeAfterSlider';

type FilterValue = 'todos' | CaseCategory;

const FILTER_OPTIONS: Array<{ value: FilterValue; label: string }> = [
  { value: 'todos', label: 'TODOS' },
  { value: 'implantes', label: 'IMPLANTES' },
  { value: 'facetas', label: 'FACETAS' },
];

export function ClinicalCasesSection() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('todos');
  const [activeMobileIndex, setActiveMobileIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const hasTrackedView = useRef(false);

  const filteredCases =
    activeFilter === 'todos'
      ? CLINICAL_CASES
      : CLINICAL_CASES.filter((item) => item.category === activeFilter);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasTrackedView.current) {
          hasTrackedView.current = true;
          trackEvent('clinical_cases_view', { filter: activeFilter });
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [activeFilter]);

  const handleFilterChange = (value: FilterValue) => {
    setActiveFilter(value);
    setActiveMobileIndex(0);
    if (carouselRef.current) {
      carouselRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
    trackEvent('clinical_cases_view', { filter: value, interaction: 'tab_switch' });
  };

  const scrollMobileSlide = (direction: 'prev' | 'next') => {
    const container = carouselRef.current;
    if (!container) return;
    const nextIdx =
      direction === 'next'
        ? Math.min(filteredCases.length - 1, activeMobileIndex + 1)
        : Math.max(0, activeMobileIndex - 1);
    setActiveMobileIndex(nextIdx);
    const cardWidth = container.firstElementChild?.clientWidth ?? 300;
    container.scrollTo({ left: nextIdx * (cardWidth + 16), behavior: 'smooth' });
  };

  const whatsappHref = buildWhatsAppUrl(
    CLINIC_CONFIG.messages.clinicalCases,
    'casos_clinicos',
    'geral'
  );

  return (
    <section
      id="resultados"
      ref={sectionRef}
      className="relative gold-gradient-soft text-[#101010] py-20 sm:py-24 lg:py-28 border-y border-[#C5A77B]/25"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Cabeçalho da seção */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#101010]/10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-[#B99A6A] mb-3">
              POSSIBILIDADES CLÍNICAS
            </p>
            <h2 className="font-serif text-[2.2rem] sm:text-[2.9rem] lg:text-[3.35rem] leading-[1.09] tracking-[-0.015em] font-normal text-[#101010]">
              Cada sorriso,{' '}
              <span className="italic font-medium text-[#B99A6A]">uma nova história.</span>
            </h2>
            <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.6] text-[#686868]">
              Conheça as possibilidades da reabilitação oral e da odontologia estética. Arraste o controle central para comparar as simulações.
            </p>
          </motion.div>

          {/* Filtros interativos: TODOS | IMPLANTES | FACETAS */}
          <div
            role="tablist"
            aria-label="Filtrar casos clínicos por categoria"
            className="inline-flex items-center self-start lg:self-end bg-[#FFFFFF]/80 border border-[#C5A77B]/35 p-1"
          >
            {FILTER_OPTIONS.map((tab) => {
              const isActive = activeFilter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(tab.value)}
                  className={`px-4 sm:px-5 py-2.5 text-[11px] font-medium tracking-[0.16em] uppercase transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C5A77B] ${
                    isActive
                      ? 'bg-[#101010] text-[#FFFFFF]'
                      : 'text-[#686868] hover:text-[#101010]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grade Desktop & Tablet (md+) */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-7 mt-10">
          {filteredCases.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="bg-[#FFFFFF] border border-[#C5A77B]/25 shadow-[0_18px_45px_-28px_rgba(16,16,16,0.16)] flex flex-col"
            >
              <BeforeAfterSlider
                beforeImage={item.beforeImage}
                afterImage={item.afterImage}
                beforeAlt={item.beforeAlt}
                afterAlt={item.afterAlt}
                imageClassBefore={item.imageClassBefore}
                imageClassAfter={item.imageClassAfter}
                isIllustrativeSimulation={item.isIllustrativeSimulation}
              />

              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-[11px] tracking-[0.14em] uppercase text-[#B99A6A]">
                  <span className="tabular-nums font-medium">{item.caseNumber}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#686868] truncate">{item.categoryLabel}</span>
                </div>

                <h3 className="mt-2.5 font-serif text-[19px] leading-snug font-medium text-[#101010]">
                  {item.title}
                </h3>

                <p className="mt-2 text-[14px] leading-relaxed text-[#686868]">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Carrossel Horizontal Mobile (< md) */}
        <div className="md:hidden mt-8">
          <div
            ref={carouselRef}
            onScroll={(e) => {
              const target = e.currentTarget;
              const width = target.firstElementChild?.clientWidth ?? 300;
              const index = Math.round(target.scrollLeft / (width + 16));
              if (index !== activeMobileIndex && index >= 0 && index < filteredCases.length) {
                setActiveMobileIndex(index);
              }
            }}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2"
          >
            {filteredCases.map((item) => (
              <article
                key={item.id}
                className="snap-center shrink-0 w-[86vw] max-w-[360px] bg-[#FFFFFF] border border-[#C5A77B]/25 shadow-[0_16px_38px_-24px_rgba(16,16,16,0.16)] flex flex-col"
              >
                <BeforeAfterSlider
                  beforeImage={item.beforeImage}
                  afterImage={item.afterImage}
                  beforeAlt={item.beforeAlt}
                  afterAlt={item.afterAlt}
                  imageClassBefore={item.imageClassBefore}
                  imageClassAfter={item.imageClassAfter}
                  isIllustrativeSimulation={item.isIllustrativeSimulation}
                />

                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-[11px] tracking-[0.14em] uppercase text-[#B99A6A]">
                    <span className="tabular-nums font-medium">{item.caseNumber}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#686868] truncate">{item.categoryLabel}</span>
                  </div>

                  <h3 className="mt-2 font-serif text-[18px] leading-snug font-medium text-[#101010]">
                    {item.title}
                  </h3>

                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#686868]">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Controles do carrossel mobile */}
          <div className="mt-4 flex items-center justify-between">
            <span className="text-[12px] text-[#686868] tabular-nums">
              {String(activeMobileIndex + 1).padStart(2, '0')} /{' '}
              {String(filteredCases.length).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Caso anterior"
                onClick={() => scrollMobileSlide('prev')}
                disabled={activeMobileIndex === 0}
                className="w-11 h-11 inline-flex items-center justify-center border border-[#C5A77B]/40 bg-[#FFFFFF]/80 text-[#101010] disabled:opacity-35 transition-opacity"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                aria-label="Próximo caso"
                onClick={() => scrollMobileSlide('next')}
                disabled={activeMobileIndex >= filteredCases.length - 1}
                className="w-11 h-11 inline-flex items-center justify-center border border-[#C5A77B]/40 bg-[#FFFFFF]/80 text-[#101010] disabled:opacity-35 transition-opacity"
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </div>

        {/* Observação ética obrigatória + Botão de conversão */}
        <div className="mt-10 pt-8 border-t border-[#101010]/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <p className="text-[13px] leading-relaxed text-[#686868] max-w-2xl">
            Cada caso é individual. A indicação do tratamento e os resultados dependem das condições clínicas de cada paciente. As imagens apresentadas nesta etapa são simulações ilustrativas e estão preparadas para substituição por registros clínicos autorizados.
          </p>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => handleWhatsAppNavigation('casos_clinicos', 'geral')}
            className="inline-flex items-center justify-center px-7 py-4 text-[12px] font-medium tracking-[0.14em] uppercase text-[#FFFFFF] bg-[#101010] hover:bg-[#1C1C1C] border border-[#C5A77B]/50 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A77B]"
          >
            AGENDE SUA AVALIAÇÃO
          </a>
        </div>
      </div>
    </section>
  );
}
