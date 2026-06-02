import { MessageSquareText, Package } from 'lucide-react';
import Checkbox from '../Common/Checkbox.jsx';
import OutlineButton from '../Buttons/OutlineButton.jsx';
import EmployeeActions from './EmployeeActions.jsx';

export default function EmployeeRow({ employee, checked, onCheckedChange, onEdit, onViewLogs, onDelete, onSuspend }) {
  return (
    <div className="table-grid grid min-h-[86px] items-center border-t border-brand-line px-3 text-[14px]">
      <Checkbox checked={checked} onChange={onCheckedChange} />
      <div className="min-w-0">
        <div className="font-bold text-[#111]">{employee.name}</div>
        <div className="mt-1 truncate text-[14px] text-[#5f6368]">
          #{employee.id} | Joined {employee.joined} | {employee.restaurant}
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-[7px] border border-[#6b7076]">
          <MessageSquareText className="h-4 w-4 text-[#111]" />
        </span>
        <span className="font-medium text-[#111]">{employee.role}</span>
      </div>
      <div>
        <span className="grid h-9 w-9 place-items-center rounded-full border border-[#b6d8ff] bg-[#f6fbff]">
          <Package className="h-4 w-4 text-brand-blue" />
        </span>
      </div>
      <div className="font-medium text-[#111]">{employee.added}</div>
      <div className="flex items-center justify-end gap-3">
        <OutlineButton className="h-10 px-4">All Boxes</OutlineButton>
        <EmployeeActions employee={employee} onEdit={onEdit} onViewLogs={onViewLogs} onDelete={onDelete} onSuspend={onSuspend} />
      </div>
    </div>
  );
}
