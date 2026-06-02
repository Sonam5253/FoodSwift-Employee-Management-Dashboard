import { motion } from 'framer-motion';
import { ClipboardList, Edit3, Trash2, XCircle } from 'lucide-react';
import { useEffect, useRef } from 'react';

const actions = [
  { label: 'Edit employee details', icon: Edit3, action: 'edit' },
  { label: 'View logs', icon: ClipboardList, action: 'logs' },
  { label: 'Suspend employee', icon: XCircle, action: 'suspend' },
  { label: 'Delete employee', icon: Trash2, action: 'delete' },
];

export default function EmployeeDropdown({ onClose, onAction }) {
  const ref = useRef(null);

  useEffect(() => {
    const handleClick = (event) => {
      if (ref.current && !ref.current.contains(event.target)) onClose();
    };
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, [onClose]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: -8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.98 }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      className="absolute right-0 top-[42px] z-30 w-[246px] overflow-hidden rounded-[8px] border border-brand-line bg-white shadow-dropdown"
      role="menu"
    >
      {actions.map(({ label, icon: Icon, action }) => (
        <button
          key={label}
          type="button"
          role="menuitem"
          onClick={() => onAction(action)}
          className="focus-ring flex h-[52px] w-full items-center gap-3 border-b border-brand-line px-4 text-left text-[14px] font-medium text-[#202124] last:border-b-0 hover:bg-gray-50"
        >
          <Icon className="h-5 w-5 text-[#70757a]" strokeWidth={1.8} />
          {label}
        </button>
      ))}
    </motion.div>
  );
}
