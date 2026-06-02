import { useEmployeeContext } from '../../context/EmployeeContext.jsx';

export default function SystemLogsPage() {
  const { logs } = useEmployeeContext();

  return (
    <div className="page-pad">
      <h1 className="mb-7 text-[28px] font-bold tracking-[-0.01em] text-[#111]">System Logs</h1>
      <div className="grid h-11 grid-cols-4 items-center bg-[#f3f3f4] px-4 text-[13px] font-semibold text-[#5f6368]">
        <div>Date</div>
        <div>Action</div>
        <div>User</div>
        <div>Status</div>
      </div>
      {logs.length ? logs.map((log) => (
        <div key={log.id} className="grid min-h-[62px] grid-cols-4 items-center border-t border-brand-line px-4 text-[13px] font-medium text-[#111]">
          <div>{log.date}</div>
          <div>{log.action}</div>
          <div>{log.user}</div>
          <div>{log.status}</div>
        </div>
      )) : (
        <div className="border-t border-brand-line py-12 text-center text-[14px] font-medium text-[#5f6368]">No logs found.</div>
      )}
    </div>
  );
}
