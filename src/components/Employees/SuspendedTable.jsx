import { ChevronLeft, ChevronRight, MoreVertical } from 'lucide-react';
import { useMemo, useState } from 'react';
import OutlineButton from '../Buttons/OutlineButton.jsx';

const pageSize = 10;

export default function SuspendedTable({ employees, onRestore }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(employees.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pagedEmployees = useMemo(() => employees.slice((currentPage - 1) * pageSize, currentPage * pageSize), [employees, currentPage]);

  if (!employees.length) {
    return (
      <div className="mt-8 border-t border-brand-line py-12 text-center text-[14px] font-medium text-[#5f6368]">
        No suspended employees found.
      </div>
    );
  }

  return (
    <div className="mt-6">
      <div className="suspended-grid grid h-9 items-center text-[12px] font-medium text-[#5f6368]">
        <div>Name</div>
        <div>Role</div>
        <div>Suspended on</div>
        <div>Reason</div>
        <div>Restore</div>
        <div />
      </div>
      <div>
        {pagedEmployees.map((employee) => (
          <div key={employee.id} className="suspended-grid grid min-h-[68px] items-center border-t border-brand-line text-[13px]">
            <div className="min-w-0">
              <div className="font-bold text-[#111]">{employee.name}</div>
              <div className="mt-1 truncate text-[11px] font-medium text-[#5f6368]">#{employee.id} | {employee.restaurant}</div>
            </div>
            <div className="font-medium text-[#111]">{employee.role}</div>
            <div className="font-medium text-[#111]">{employee.suspendedOn}</div>
            <div className="font-medium text-[#111]">{employee.reason}</div>
            <div>
              <OutlineButton className="h-9 px-4 text-[12px]" onClick={() => onRestore(employee)}>Restore</OutlineButton>
            </div>
            <button type="button" className="focus-ring grid h-8 w-8 place-items-center justify-self-end rounded-[6px]" aria-label={`Open actions for ${employee.name}`}>
              <MoreVertical className="h-5 w-5" />
            </button>
          </div>
        ))}
      </div>
      <div className="mt-9 flex items-center justify-center gap-3 text-[13px] font-semibold text-[#111]">
        <span>
          {(currentPage - 1) * pageSize + 1}-{Math.min(currentPage * pageSize, employees.length)} of {employees.length}
        </span>
        <button type="button" disabled={currentPage === 1} onClick={() => setPage((value) => Math.max(1, value - 1))} className="focus-ring grid h-9 w-9 place-items-center rounded-[7px] border border-brand-line disabled:opacity-40" aria-label="Previous suspended page">
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button type="button" disabled={currentPage === totalPages} onClick={() => setPage((value) => Math.min(totalPages, value + 1))} className="focus-ring grid h-9 w-9 place-items-center rounded-[7px] border border-brand-line disabled:opacity-40" aria-label="Next suspended page">
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
