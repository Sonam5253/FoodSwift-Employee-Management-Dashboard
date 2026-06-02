import { Plus, Users } from 'lucide-react';
import PrimaryButton from '../Buttons/PrimaryButton.jsx';

export default function EmployeeEmptyState({ onAdd }) {
  return (
    <div className="flex min-h-[520px] flex-col items-center justify-center text-center">
      <div className="mb-7 grid h-[132px] w-[132px] place-items-center rounded-full bg-[#e8f1ff]">
        <Users className="h-[70px] w-[70px] text-brand-blue" strokeWidth={1.8} />
      </div>
      <h2 className="text-[15px] font-bold text-[#111]">No employees added yet</h2>
      <p className="mt-4 max-w-[360px] text-[13px] font-medium leading-6 text-[#111]">
        Start by adding managers/drivers to your team.
        <br />
        Once added, they can start accessing and managing your system.
      </p>
      <PrimaryButton className="mt-7 h-10 px-5" icon={Plus} onClick={onAdd}>
        Add Employee
      </PrimaryButton>
    </div>
  );
}
