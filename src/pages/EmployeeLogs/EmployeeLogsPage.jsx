import { ArrowLeft } from 'lucide-react';
import { useMemo } from 'react';
import { useEmployeeContext } from '../../context/EmployeeContext.jsx';

export default function EmployeeLogsPage({ onNavigate, routeParams }) {
  const { employees, suspended, logs } = useEmployeeContext();
  const employee = [...employees, ...suspended].find((item) => item.id === routeParams.employeeId);
  const employeeLogs = useMemo(() => {
    const found = logs.filter((log) => log.employeeId === routeParams.employeeId);
    if (found.length) return found;
    return [
      { id: 'fallback-1', date: "20 June '25", action: 'Joined Company', user: employee?.name || 'Employee', status: 'Success' },
      { id: 'fallback-2', date: "20 June '25", action: 'Assigned Box', user: 'System', status: 'Success' },
      { id: 'fallback-3', date: "21 June '25", action: 'Completed Delivery', user: employee?.name || 'Employee', status: 'Success' },
      { id: 'fallback-4', date: "21 June '25", action: 'Updated Profile', user: 'Akash Sharma', status: 'Success' },
    ];
  }, [employee?.name, logs, routeParams.employeeId]);

  return (
    <div className="page-pad">
      <button
        type="button"
        onClick={() => onNavigate('employees')}
        className="focus-ring mb-4 flex items-center gap-1 text-[12px] font-bold uppercase text-brand-blue"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Employees
      </button>
      <h1 className="mb-7 text-[28px] font-bold tracking-[-0.01em] text-[#111]">Employee Logs</h1>
      {employee ? (
        <div className="mb-6 rounded-[8px] border border-brand-line px-5 py-4">
          <div className="text-[16px] font-bold text-[#111]">{employee.name}</div>
          <div className="mt-1 text-[13px] font-medium text-[#5f6368]">#{employee.id} | {employee.role} | {employee.restaurant}</div>
        </div>
      ) : null}
      <div className="space-y-3">
        {employeeLogs.length ? employeeLogs.map((log) => (
          <div key={log.id} className="border-l-2 border-brand-blue px-4 py-2">
            <div className="text-[14px] font-bold text-[#111]">{log.action}</div>
            <div className="mt-1 text-[12px] font-medium text-[#5f6368]">{log.date} | {log.user} | {log.status}</div>
          </div>
        )) : (
          <div className="border-t border-brand-line py-12 text-center text-[14px] font-medium text-[#5f6368]">No logs found.</div>
        )}
      </div>
    </div>
  );
}
