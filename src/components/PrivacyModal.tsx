import { useEffect } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyModal({ isOpen, onClose }: PrivacyModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#101010]/70 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-[#FFFFFF] text-[#101010] border border-[#C5A77B]/35 p-6 sm:p-9 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#101010]/10">
              <div>
                <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B99A6A]">
                  LGPD &amp; TRANSPARÊNCIA
                </p>
                <h2
                  id="privacy-modal-title"
                  className="mt-1 font-serif text-2xl font-normal text-[#101010]"
                >
                  Política de Privacidade
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar política de privacidade"
                className="w-10 h-10 inline-flex items-center justify-center text-[#686868] hover:text-[#101010] border border-[#101010]/10 cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.6} />
              </button>
            </div>

            <div className="mt-6 space-y-4 text-[14px] leading-[1.7] text-[#686868]">
              <p>
                A privacidade dos visitantes do site da <strong className="font-medium text-[#101010]">Dra. Roberta Martins – Odontologia</strong> é tratada em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 – LGPD).
              </p>
              <h3 className="font-serif text-[17px] text-[#101010] pt-2">
                1. Coleta e uso de informações
              </h3>
              <p>
                Este site não solicita formulários extensos nem armazena dados clínicos sensíveis no navegador. Ao clicar em um dos botões de atendimento, você será direcionado ao WhatsApp oficial da clínica para conversar diretamente com nossa equipe.
              </p>
              <h3 className="font-serif text-[17px] text-[#101010] pt-2">
                2. Parâmetros de campanha e cookies de mensuração
              </h3>
              <p>
                Mediante o seu consentimento, utilizamos ferramentas de análise e mensuração (como Google Tag Manager, Google Analytics 4, Google Ads e Meta Pixel) além da preservação temporária de parâmetros UTM de origem para compreender quais informações despertaram maior interesse e aprimorar a qualidade do atendimento.
              </p>
              <h3 className="font-serif text-[17px] text-[#101010] pt-2">
                3. Controle do visitante
              </h3>
              <p>
                Você pode aceitar, recusar cookies analíticos ou alterar suas preferências a qualquer momento pelo link &ldquo;Preferências de Cookies&rdquo; no rodapé desta página.
              </p>
            </div>

            <div className="mt-7 pt-5 border-t border-[#101010]/10 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 text-[11px] font-medium tracking-[0.14em] uppercase bg-[#101010] text-[#FFFFFF] hover:bg-[#1C1C1C] cursor-pointer"
              >
                Fechar
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
