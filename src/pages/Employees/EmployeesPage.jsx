import { Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import PrimaryButton from '../../components/Buttons/PrimaryButton.jsx';
import Checkbox from '../../components/Common/Checkbox.jsx';
import EmployeeEmptyState from '../../components/Employees/EmployeeEmptyState.jsx';
import EmployeeTable from '../../components/Employees/EmployeeTable.jsx';
import AddEmployeeModal from '../../components/Modal/AddEmployeeModal.jsx';
import ConfirmModal from '../../components/Modal/ConfirmModal.jsx';
import SearchInput from '../../components/Search/SearchInput.jsx';
import { useEmployeeContext } from '../../context/EmployeeContext.jsx';

export default function EmployeesPage({ onNavigate }) {
  const { employees, addEmployee, updateEmployee, deleteEmployee, suspendEmployee } = useEmployeeContext();
  const [query, setQuery] = useState('');
  const [grouped, setGrouped] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [suspendTarget, setSuspendTarget] = useState(null);
  const [feedback, setFeedback] = useState('');

  const filteredEmployees = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return employees;
    return employees.filter((employee) => (
      employee.name.toLowerCase().includes(normalized)
      || employee.id.toLowerCase().includes(normalized)
      || employee.restaurant.toLowerCase().includes(normalized)
      || employee.role.toLowerCase().includes(normalized)
    ));
  }, [employees, query]);

  const groupedEmployees = useMemo(() => ({
    connected: filteredEmployees.filter((employee) => employee.box === 'connected'),
    disconnected: filteredEmployees.filter((employee) => employee.box === 'disconnected'),
    managers: filteredEmployees.filter((employee) => employee.role === 'Manager'),
  }), [filteredEmployees]);

  const hasNoEmployees = employees.length === 0 && !query;

  const handleModalSubmit = (form) => {
    const result = editingEmployee ? updateEmployee(editingEmployee.id, form) : addEmployee(form);
    if (result.ok) {
      setFeedback(editingEmployee ? 'Employee updated successfully.' : 'Employee added successfully.');
      setEditingEmployee(null);
    }
    return result;
  };

  return (
    <div className="page-pad">
      <div className="mb-7 flex items-center justify-between gap-6">
        <h1 className="text-[28px] font-bold tracking-[-0.01em] text-[#111]">Employees</h1>
        {hasNoEmployees ? (
          <button type="button" className="focus-ring text-[13px] font-bold uppercase tracking-[0.01em] text-brand-blue">
            Know More
          </button>
        ) : (
          <div className="flex items-center gap-7">
            <button
              type="button"
              onClick={() => onNavigate('suspended')}
              className="focus-ring text-[14px] font-bold uppercase tracking-[0.01em] text-brand-blue"
            >
              View Suspended
            </button>
            <PrimaryButton icon={Plus} onClick={() => setModalOpen(true)}>
              Add New
            </PrimaryButton>
          </div>
        )}
      </div>

      {feedback ? (
        <div className="mb-4 rounded-[7px] border border-[#b7dfc2] bg-[#f0fff4] px-4 py-3 text-[13px] font-semibold text-[#166534]">
          {feedback}
        </div>
      ) : null}

      {!hasNoEmployees ? (
        <>
          <div className="flex items-center justify-between gap-4">
            <SearchInput value={query} onChange={setQuery} />
            <div className="flex items-center gap-4">
              <span className="text-[14px] font-medium text-[#4d5157]">{filteredEmployees.length} entries</span>
              <Checkbox checked={grouped} onChange={setGrouped} label="Grouped" />
            </div>
          </div>
          <EmployeeTable
            employees={filteredEmployees}
            groupedEmployees={groupedEmployees}
            grouped={grouped}
            onEdit={(employee) => {
              setEditingEmployee(employee);
              setModalOpen(true);
            }}
            onViewLogs={(employee) => onNavigate('employee-logs', { employeeId: employee.id })}
            onDelete={setDeleteTarget}
            onSuspend={setSuspendTarget}
          />
        </>
      ) : (
        <EmployeeEmptyState onAdd={() => setModalOpen(true)} />
      )}

      <AddEmployeeModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingEmployee(null);
        }}
        onAdd={handleModalSubmit}
        employee={editingEmployee}
        mode={editingEmployee ? 'edit' : 'add'}
      />
      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Employee?"
        message={deleteTarget ? `This will remove ${deleteTarget.name} from active employees.` : ''}
        confirmLabel="Delete"
        danger
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          deleteEmployee(deleteTarget.id);
          setDeleteTarget(null);
          setFeedback('Employee deleted successfully.');
        }}
      />
      <ConfirmModal
        open={Boolean(suspendTarget)}
        title="Suspend Employee?"
        message={suspendTarget ? `${suspendTarget.name} will move to suspended employees.` : ''}
        confirmLabel="Suspend"
        onClose={() => setSuspendTarget(null)}
        onConfirm={() => {
          suspendEmployee(suspendTarget, 'Policy violation');
          setSuspendTarget(null);
          setFeedback('Employee suspended successfully.');
        }}
      />
    </div>
  );
}
