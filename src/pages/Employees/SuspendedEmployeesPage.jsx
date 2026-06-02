import { ArrowLeft, Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import PrimaryButton from '../../components/Buttons/PrimaryButton.jsx';
import Checkbox from '../../components/Common/Checkbox.jsx';
import AddEmployeeModal from '../../components/Modal/AddEmployeeModal.jsx';
import SearchInput from '../../components/Search/SearchInput.jsx';
import SuspendedTable from '../../components/Employees/SuspendedTable.jsx';
import { useEmployeeContext } from '../../context/EmployeeContext.jsx';

export default function SuspendedEmployeesPage({ onNavigate }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [grouped, setGrouped] = useState(false);
  const { employees, suspended, addEmployee, restoreEmployee } = useEmployeeContext();

  const filtered = useMemo(() => suspended.filter((employee) => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return true;
    return (
      employee.name.toLowerCase().includes(normalized)
      || employee.id.toLowerCase().includes(normalized)
      || employee.restaurant.toLowerCase().includes(normalized)
      || employee.role.toLowerCase().includes(normalized)
    );
  }), [suspended, query]);

  return (
    <div className="page-pad">
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => onNavigate('employees')}
          className="focus-ring flex items-center gap-1 text-[12px] font-bold uppercase text-brand-blue"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Employees
        </button>
        <PrimaryButton icon={Plus} onClick={() => setModalOpen(true)}>
          Add New
        </PrimaryButton>
      </div>

      <h1 className="text-[20px] font-bold text-[#111]">Employees</h1>

      <div className="mt-5 flex items-end justify-between border-b border-brand-line">
        <div className="flex gap-7">
          <button type="button" onClick={() => onNavigate('employees')} className="focus-ring pb-3 text-[13px] font-semibold text-[#4d5157]">
            Active ({employees.length})
          </button>
          <button type="button" className="focus-ring border-b-2 border-brand-blue pb-3 text-[13px] font-bold text-brand-blue" aria-current="page">
            Suspended ({suspended.length})
          </button>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-4">
        <SearchInput value={query} onChange={setQuery} />
        <div className="flex items-center gap-4">
          <span className="text-[14px] font-medium text-[#4d5157]">{filtered.length} entries</span>
          <Checkbox checked={grouped} onChange={setGrouped} label="Grouped" />
        </div>
      </div>

      <SuspendedTable employees={filtered} onRestore={restoreEmployee} />
      <AddEmployeeModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdd={(form) => {
          const result = addEmployee(form);
          if (result.ok) onNavigate('employees');
          return result;
        }}
      />
    </div>
  );
}
