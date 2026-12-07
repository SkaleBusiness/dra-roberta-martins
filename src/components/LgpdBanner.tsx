import { AnimatePresence, motion } from 'motion/react';
import { ConsentStatus } from '../utils/tracking';

interface LgpdBannerProps {
  consentStatus: ConsentStatus;
  onAccept: () => void;
  onEssentialOnly: () => void;
  onOpenPrivacy: () => void;
}

export function LgpdBanner({
  consentStatus,
  onAccept,
  onEssentialOnly,
  onOpenPrivacy,
}: LgpdBannerProps) {
  return (
    <AnimatePresence>
      {consentStatus === 'pending' && (
        <motion.aside
          aria-label="Preferências de privacidade"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-16 md:bottom-6 left-4 right-4 md:right-auto md:max-w-md z-40 bg-[#FFFFFF] border border-[#C5A77B]/40 shadow-[0_18px_45px_-16px_rgba(16,16,16,0.22)] p-4 sm:p-5"
        >
          <p className="text-[12.5px] leading-relaxed text-[#1C1C1C]">
            Utilizamos cookies de mensuração para aprimorar sua experiência em conformidade com a LGPD.{' '}
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="underline underline-offset-2 text-[#B99A6A] hover:text-[#101010] transition-colors cursor-pointer"
            >
              Política de Privacidade
            </button>
            .
          </p>
          <div className="mt-3.5 flex items-center gap-2.5">
            <button
              type="button"
              onClick={onAccept}
              className="px-4 py-2 text-[11px] font-medium tracking-[0.12em] uppercase bg-[#101010] text-[#FFFFFF] hover:bg-[#1C1C1C] transition-colors cursor-pointer whitespace-nowrap"
            >
              Aceitar
            </button>
            <button
              type="button"
              onClick={onEssentialOnly}
              className="px-4 py-2 text-[11px] font-medium tracking-[0.1em] uppercase text-[#686868] border border-[#101010]/15 hover:text-[#101010] transition-colors cursor-pointer whitespace-nowrap"
            >
              Apenas essenciais
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
