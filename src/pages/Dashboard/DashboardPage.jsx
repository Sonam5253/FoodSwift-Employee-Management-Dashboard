import { useState } from 'react';
import EmployeeEmptyState from '../../components/Employees/EmployeeEmptyState.jsx';
import AddEmployeeModal from '../../components/Modal/AddEmployeeModal.jsx';
import StatsCard from '../../components/Common/StatsCard.jsx';
import { useEmployeeContext } from '../../context/EmployeeContext.jsx';

export default function DashboardPage({ onNavigate }) {
  const { addEmployee, stats } = useEmployeeContext();
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="page-pad">
      <div className="mb-7 flex items-center justify-between gap-6">
        <h1 className="text-[28px] font-bold tracking-[-0.01em] text-[#111]">Dashboard</h1>
        <button type="button" className="focus-ring text-[13px] font-bold uppercase tracking-[0.01em] text-brand-blue">
          Know More
        </button>
      </div>

      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatsCard label="Total Employees" value={stats.total} />
        <StatsCard label="Active Employees" value={stats.active} />
        <StatsCard label="Suspended Employees" value={stats.suspended} />
        <StatsCard label="Connected Boxes" value={stats.connectedBoxes} />
      </div>

      <EmployeeEmptyState onAdd={() => setModalOpen(true)} />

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
