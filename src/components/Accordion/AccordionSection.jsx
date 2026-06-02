import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function AccordionSection({ title, children, open, onToggle, rightContent }) {
  return (
    <section className="overflow-visible bg-white">
      <button
        type="button"
        onClick={onToggle}
        className="focus-ring flex h-[62px] w-full items-center justify-between bg-[#f3f3f4] px-5 text-left text-[16px] font-medium text-[#111]"
        aria-expanded={open}
      >
        <span>{title}</span>
        <span className="flex items-center gap-4">
          {rightContent}
          <ChevronDown className={`h-5 w-5 text-[#4d5157] transition-transform ${open ? 'rotate-180' : ''}`} />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="overflow-visible"
          >
            {children}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
