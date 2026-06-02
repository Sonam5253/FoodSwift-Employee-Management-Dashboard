/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { activeEmployees as activeSeed, suspendedEmployees as suspendedSeed } from '../data/employees.js';

const EmployeeContext = createContext(null);
const employeesKey = 'foodswift:employees';
const suspendedKey = 'foodswift:suspended-employees';
const logsKey = 'foodswift:employee-logs';

const todayLabel = () => new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: '2-digit' }).replace(',', '');

const readStored = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

const splitName = (name = '') => {
  const [firstName = '', ...rest] = name.split(' ');
  return { firstName, lastName: rest.join(' ') };
};

const normalizeEmployee = (form, existing = {}) => {
  const firstName = form.firstName?.trim() || splitName(existing.name).firstName;
  const lastName = form.lastName?.trim() || splitName(existing.name).lastName;
  const role = form.role || existing.role || 'Driver';
  const id = form.employeeId?.trim() || existing.id || `DP${Math.floor(1000 + Math.random() * 9000)}`;

  return {
    ...existing,
    id,
    name: `${firstName} ${lastName}`.trim(),
    firstName,
    lastName,
    countryCode: form.countryCode || existing.countryCode || '+91',
    phone: form.phone || existing.phone || '',
    email: form.email || existing.email || '',
    role,
    joined: form.joiningDate || existing.joined || "20 June '25",
    restaurant: form.restaurant || existing.restaurant || 'Da Pizza Place',
    box: role === 'Manager' ? 'managers' : (existing.box === 'disconnected' ? 'disconnected' : 'connected'),
    added: existing.added || 'Today',
  };
};

export function EmployeeProvider({ children }) {
  const [employees, setEmployees] = useState(() => readStored(employeesKey, activeSeed));
  const [suspended, setSuspended] = useState(() => readStored(suspendedKey, suspendedSeed));
  const [logs, setLogs] = useState(() => readStored(logsKey, [
    { id: 'log-1', employeeId: 'DP1234', date: "20 June '25", action: 'Joined Company', user: 'Akash Sharma', status: 'Success' },
    { id: 'log-2', employeeId: 'DP1234', date: "20 June '25", action: 'Assigned Box', user: 'System', status: 'Success' },
    { id: 'log-3', employeeId: 'DP1234', date: "21 June '25", action: 'Completed Delivery', user: 'Ravi Kumar', status: 'Success' },
  ]));

  useEffect(() => localStorage.setItem(employeesKey, JSON.stringify(employees)), [employees]);
  useEffect(() => localStorage.setItem(suspendedKey, JSON.stringify(suspended)), [suspended]);
  useEffect(() => localStorage.setItem(logsKey, JSON.stringify(logs)), [logs]);

  const addLog = useCallback((employeeId, action, user = 'Akash Sharma', status = 'Success') => {
    setLogs((current) => [
      { id: `log-${Date.now()}-${Math.random()}`, employeeId, date: todayLabel(), action, user, status },
      ...current,
    ]);
  }, []);

  const addEmployee = useCallback((form) => {
    if (!form.firstName?.trim() || !form.lastName?.trim() || !form.role) {
      return { ok: false, message: 'First name, last name, and role are required.' };
    }
    const employee = normalizeEmployee(form);
    setEmployees((current) => [employee, ...current]);
    addLog(employee.id, 'Joined Company');
    return { ok: true, employee };
  }, [addLog]);

  const updateEmployee = useCallback((id, form) => {
    let updated;
    setEmployees((current) => current.map((employee) => {
      if (employee.id !== id) return employee;
      updated = normalizeEmployee(form, employee);
      return updated;
    }));
    addLog(id, 'Updated Profile');
    return { ok: true, employee: updated };
  }, [addLog]);

  const deleteEmployee = useCallback((id) => {
    setEmployees((current) => current.filter((employee) => employee.id !== id));
    addLog(id, 'Deleted Employee', 'Akash Sharma', 'Deleted');
  }, [addLog]);

  const suspendEmployee = useCallback((employee, reason = 'Policy violation') => {
    setEmployees((current) => current.filter((item) => item.id !== employee.id));
    setSuspended((current) => [
      { ...employee, suspendedOn: "20 June '25", reason },
      ...current.filter((item) => item.id !== employee.id),
    ]);
    addLog(employee.id, 'Suspended Employee', 'Akash Sharma', 'Suspended');
  }, [addLog]);

  const restoreEmployee = useCallback((employee) => {
    const restored = { ...employee, added: 'Today' };
    delete restored.suspendedOn;
    delete restored.reason;
    setSuspended((current) => current.filter((item) => item.id !== employee.id));
    setEmployees((current) => [restored, ...current.filter((item) => item.id !== employee.id)]);
    addLog(employee.id, 'Restored Employee');
  }, [addLog]);

  const stats = useMemo(() => ({
    total: employees.length + suspended.length,
    active: employees.length,
    suspended: suspended.length,
    connectedBoxes: employees.filter((employee) => employee.box === 'connected').length,
    disconnectedBoxes: employees.filter((employee) => employee.box === 'disconnected').length,
    managers: employees.filter((employee) => employee.role === 'Manager').length,
  }), [employees, suspended]);

  const value = useMemo(() => ({
    employees,
    suspended,
    logs,
    stats,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    suspendEmployee,
    restoreEmployee,
  }), [employees, suspended, logs, stats, addEmployee, updateEmployee, deleteEmployee, suspendEmployee, restoreEmployee]);

  return <EmployeeContext.Provider value={value}>{children}</EmployeeContext.Provider>;
}

export function useEmployeeContext() {
  const context = useContext(EmployeeContext);
  if (!context) throw new Error('useEmployeeContext must be used inside EmployeeProvider');
  return context;
}
