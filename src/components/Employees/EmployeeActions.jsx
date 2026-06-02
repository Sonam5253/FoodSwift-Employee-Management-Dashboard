import { AnimatePresence } from 'framer-motion';
import { MoreVertical } from 'lucide-react';
import { useState } from 'react';
import EmployeeDropdown from './EmployeeDropdown.jsx';

export default function EmployeeActions({ employee, onEdit, onViewLogs, onDelete, onSuspend }) {
  const [open, setOpen] = useState(false);

  const handleAction = (action) => {
    if (action === 'edit') onEdit(employee);
    if (action === 'logs') onViewLogs(employee);
    if (action === 'delete') onDelete(employee);
    if (action === 'suspend') onSuspend(employee);
    setOpen(false);
  };

  return (
    <div className="relative flex justify-end">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className={`focus-ring grid h-10 w-10 place-items-center rounded-[7px] border text-[#111] ${open ? 'border-brand-blue' : 'border-transparent'}`}
        aria-label={`Open actions for ${employee.name}`}
        aria-expanded={open}
      >
        <MoreVertical className="h-5 w-5" />
      </button>
      <AnimatePresence>
        {open ? (
          <EmployeeDropdown
            onClose={() => setOpen(false)}
            onAction={handleAction}
          />
        ) : null}
      </AnimatePresence>
    </div>
  );
}
