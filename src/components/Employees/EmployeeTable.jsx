import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import Checkbox from '../Common/Checkbox.jsx';
import AccordionSection from '../Accordion/AccordionSection.jsx';
import EmployeeRow from './EmployeeRow.jsx';

const pageSize = 50;

export default function EmployeeTable({ employees, groupedEmployees, grouped, onEdit, onViewLogs, onDelete, onSuspend }) {
  const [checkedIds, setCheckedIds] = useState([]);
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState({ connected: true, disconnected: false, managers: false });
  const totalPages = Math.max(1, Math.ceil(employees.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pagedEmployees = useMemo(() => employees.slice((currentPage - 1) * pageSize, currentPage * pageSize), [employees, currentPage]);

  const toggleAll = (items, checked) => {
    const ids = items.map((employee) => employee.id);
    setCheckedIds((current) => (
      checked
        ? Array.from(new Set([...current, ...ids]))
        : current.filter((id) => !ids.includes(id))
    ));
  };

  const toggleId = (id, checked) => {
    setCheckedIds((current) => (checked ? [...current, id] : current.filter((item) => item !== id)));
  };

  const paginationLabel = employees.length
    ? `${(currentPage - 1) * pageSize + 1}-${Math.min(currentPage * pageSize, employees.length)}`
    : '0-0';

  const pager = (
    <div className="flex items-center gap-3 text-[14px] font-medium text-[#4d5157]">
      <span>{paginationLabel}</span>
      <button type="button" disabled={currentPage === 1} onClick={() => setPage((value) => Math.max(1, value - 1))} className="focus-ring grid h-9 w-9 place-items-center rounded-[8px] border border-[#8f969e] disabled:opacity-40" aria-label="Previous page">
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button type="button" disabled={currentPage === totalPages} onClick={() => setPage((value) => Math.min(totalPages, value + 1))} className="focus-ring grid h-9 w-9 place-items-center rounded-[8px] border border-[#8f969e] disabled:opacity-40" aria-label="Next page">
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );

  const header = (items = pagedEmployees) => (
    <div className="table-grid grid h-[60px] items-center px-3 text-[14px] font-medium text-[#5f6368]">
      <Checkbox checked={items.length > 0 && items.every((employee) => checkedIds.includes(employee.id))} onChange={(checked) => toggleAll(items, checked)} />
      <div>Name</div>
      <div>Role</div>
      <div>Box</div>
      <div>Added</div>
      <div />
    </div>
  );

  const rows = (items) => items.map((employee) => (
    <EmployeeRow
      key={employee.id}
      employee={employee}
      checked={checkedIds.includes(employee.id)}
      onCheckedChange={(checked) => toggleId(employee.id, checked)}
      onEdit={onEdit}
      onViewLogs={onViewLogs}
      onDelete={onDelete}
      onSuspend={onSuspend}
    />
  ));

  if (!employees.length) {
    return (
      <div className="mt-7 border-t border-brand-line py-12 text-center text-[14px] font-medium text-[#5f6368]">
        No employees found.
      </div>
    );
  }

  if (!grouped) {
    return (
      <div className="mt-7">
        <div className="flex h-[62px] items-center justify-between bg-[#f3f3f4] px-5">
          <span className="text-[16px] font-medium text-[#111]">Employees</span>
          {pager}
        </div>
        {header(pagedEmployees)}
        {rows(pagedEmployees)}
      </div>
    );
  }

  return (
    <div className="mt-7 space-y-[10px]">
      <AccordionSection
        title="Box connected"
        open={open.connected}
        onToggle={() => setOpen((state) => ({ ...state, connected: !state.connected }))}
        rightContent={pager}
      >
        {header(groupedEmployees.connected)}
        <div>
          {groupedEmployees.connected.length ? rows(groupedEmployees.connected) : (
            <div className="border-t border-brand-line px-4 py-5 text-[14px] text-[#3f4246]">
              Ask drivers to connect to a box to see the list here!
            </div>
          )}
        </div>
      </AccordionSection>

      <AccordionSection
        title="Box disconnected"
        open={open.disconnected}
        onToggle={() => setOpen((state) => ({ ...state, disconnected: !state.disconnected }))}
      >
        {groupedEmployees.disconnected.length ? rows(groupedEmployees.disconnected) : (
          <div className="border-t border-brand-line px-4 py-5 text-[14px] text-[#3f4246]">No disconnected employees found.</div>
        )}
      </AccordionSection>

      <AccordionSection
        title="Managers"
        open={open.managers}
        onToggle={() => setOpen((state) => ({ ...state, managers: !state.managers }))}
      >
        {groupedEmployees.managers.length ? rows(groupedEmployees.managers) : (
          <div className="border-t border-brand-line px-4 py-5 text-[14px] text-[#3f4246]">No managers found.</div>
        )}
      </AccordionSection>
    </div>
  );
}
