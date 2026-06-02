import { useMemo, useState } from 'react';
import { activeEmployees as activeSeed, suspendedEmployees as suspendedSeed } from '../data/employees.js';

export default function useEmployees() {
  const [employees, setEmployees] = useState(activeSeed);
  const [suspended, setSuspended] = useState(suspendedSeed);
  const [query, setQuery] = useState('');
  const [grouped, setGrouped] = useState(false);

  const filteredEmployees = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return employees;
    return employees.filter((employee) => (
      employee.name.toLowerCase().includes(normalized)
      || employee.id.toLowerCase().includes(normalized)
    ));
  }, [employees, query]);

  const groupedEmployees = useMemo(() => ({
    connected: filteredEmployees.filter((employee) => employee.box === 'connected'),
    disconnected: filteredEmployees.filter((employee) => employee.box === 'disconnected'),
    managers: filteredEmployees.filter((employee) => employee.role === 'Manager'),
  }), [filteredEmployees]);

  const addEmployee = (employee) => {
    setEmployees((current) => [
      {
        id: employee.employeeId || `DP${Math.floor(1000 + Math.random() * 9000)}`,
        name: `${employee.firstName} ${employee.lastName}`.trim(),
        role: employee.role,
        joined: employee.joiningDate || "20 June '25",
        restaurant: employee.restaurant || 'Da Pizza Place',
        box: employee.role === 'Manager' ? 'managers' : 'connected',
        added: 'Today',
      },
      ...current,
    ]);
  };

  const deleteEmployee = (id) => {
    setEmployees((current) => current.filter((employee) => employee.id !== id));
  };

  const suspendEmployee = (employee) => {
    setEmployees((current) => current.filter((item) => item.id !== employee.id));
    setSuspended((current) => [
      {
        ...employee,
        suspendedOn: "20 June '25",
        reason: 'Policy violation',
      },
      ...current,
    ]);
  };

  return {
    employees,
    suspended,
    query,
    setQuery,
    grouped,
    setGrouped,
    filteredEmployees,
    groupedEmployees,
    addEmployee,
    deleteEmployee,
    suspendEmployee,
  };
}
