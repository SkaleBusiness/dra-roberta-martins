import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FAQ_ITEMS } from '../config/clinic';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="duvidas"
      className="bg-[#F8F7F4] text-[#101010] py-16 sm:py-20 lg:py-24 border-t border-[#101010]/6"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="text-center mb-10 sm:mb-12"
        >
          <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-[#B99A6A] mb-3">
            INFORMAÇÕES IMPORTANTES
          </p>
          <h2 className="font-serif text-[2rem] sm:text-[2.6rem] leading-[1.12] tracking-[-0.015em] font-normal text-[#101010]">
            Vamos esclarecer suas{' '}
            <span className="italic font-medium text-[#B99A6A]">dúvidas?</span>
          </h2>
        </motion.div>

        <div className="border-t border-[#101010]/12">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            return (
              <div key={item.id} className="border-b border-[#101010]/12">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="w-full py-5 sm:py-6 flex items-center justify-between gap-6 text-left group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A77B]"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-serif text-xs text-[#C5A77B] tabular-nums shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-serif text-[18px] sm:text-[20px] font-normal text-[#101010] group-hover:text-[#B99A6A] transition-colors">
                      {item.question}
                    </span>
                  </span>

                  <span
                    aria-hidden="true"
                    className="w-8 h-8 rounded-full border border-[#C5A77B]/40 flex items-center justify-center shrink-0 text-[#B99A6A] group-hover:border-[#B99A6A] transition-colors"
                  >
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5" strokeWidth={1.6} />
                    ) : (
                      <Plus className="w-3.5 h-3.5" strokeWidth={1.6} />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pl-8 sm:pl-9 pr-10 text-[15px] leading-[1.7] text-[#686868]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
