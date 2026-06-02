import { Check, ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';
import PrimaryButton from '../Buttons/PrimaryButton.jsx';
import Input from '../Common/Input.jsx';
import Modal from './Modal.jsx';

const emptyForm = {
  firstName: '',
  lastName: '',
  countryCode: '+91',
  phone: '',
  email: '',
  employeeId: '',
  joiningDate: '',
  role: 'Driver',
  restaurant: '',
};

function SectionLabel({ children }) {
  return <h3 className="mb-3 text-[12px] font-bold text-[#24272b]">{children}</h3>;
}

const toForm = (employee) => {
  if (!employee) return emptyForm;
  const [firstName = '', ...rest] = employee.name.split(' ');
  return {
    firstName: employee.firstName || firstName,
    lastName: employee.lastName || rest.join(' '),
    countryCode: employee.countryCode || '+91',
    phone: employee.phone || '',
    email: employee.email || '',
    employeeId: employee.id || '',
    joiningDate: employee.joined || '',
    role: employee.role || 'Driver',
    restaurant: employee.restaurant || '',
  };
};

export default function AddEmployeeModal({ open, onClose, onAdd, employee, mode = 'add' }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      setForm(toForm(employee));
      setError('');
    }
  }, [employee, open]);

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const submit = (event) => {
    event.preventDefault();
    if (!form.firstName.trim() || !form.lastName.trim() || !form.role) {
      setError('First name, last name, and role are required.');
      return;
    }
    const result = onAdd(form);
    if (result?.ok === false) {
      setError(result.message);
      return;
    }
    setForm(emptyForm);
    onClose(result?.employee);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={mode === 'edit' ? 'Edit employee details' : "Who's on your team?"}
      subtitle="Create an account for your employee and assign them their role."
    >
      <form onSubmit={submit} className="space-y-5">
        <div>
          <SectionLabel>Basic details</SectionLabel>
          <div className="grid grid-cols-2 gap-3">
            <Input aria-label="First name" placeholder="First name" value={form.firstName} onChange={(event) => update('firstName', event.target.value)} required />
            <Input aria-label="Last name" placeholder="Last name" value={form.lastName} onChange={(event) => update('lastName', event.target.value)} required />
          </div>
        </div>

        <div>
          <SectionLabel>Contact details</SectionLabel>
          <div className="grid grid-cols-[84px_1fr_1fr] gap-3">
            <Input aria-label="Country code" value={form.countryCode} onChange={(event) => update('countryCode', event.target.value)} />
            <Input aria-label="Phone number" placeholder="00000 00000" value={form.phone} onChange={(event) => update('phone', event.target.value)} />
            <Input aria-label="Email address" type="email" placeholder="Email address" value={form.email} onChange={(event) => update('email', event.target.value)} />
          </div>
        </div>

        <div>
          <SectionLabel>Employment details</SectionLabel>
          <div className="grid grid-cols-2 gap-3">
            <Input aria-label="Employee ID" placeholder="Employee ID" value={form.employeeId} onChange={(event) => update('employeeId', event.target.value)} />
            <Input aria-label="Joining date" placeholder="Joining date" value={form.joiningDate} onChange={(event) => update('joiningDate', event.target.value)} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-5">
          <div>
            <SectionLabel>Role permissions</SectionLabel>
            <div className="space-y-3">
              {['Driver', 'Manager'].map((role) => (
                <label key={role} className="flex items-start gap-3">
                  <input
                    type="radio"
                    name="role"
                    checked={form.role === role}
                    onChange={() => update('role', role)}
                    className="mt-1 h-4 w-4 accent-brand-blue"
                  />
                  <span>
                    <span className="block text-[12px] font-bold text-[#111]">{role}</span>
                    <span className="block text-[10px] font-medium leading-4 text-[#4f555d]">
                      {role === 'Driver' ? 'Can access assigned boxes and complete deliveries.' : 'Can manage employees, view logs and system settings.'}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </div>
          <label className="block">
            <SectionLabel>Assigned restaurant (optional)</SectionLabel>
            <span className="relative block">
              <select
                value={form.restaurant}
                onChange={(event) => update('restaurant', event.target.value)}
                className="focus-ring h-10 w-full appearance-none rounded-[6px] border border-[#d8dde5] bg-white px-3 pr-9 text-[12px] text-[#4f555d]"
              >
                <option value="">Select restaurant</option>
                <option>Da Pizza Place</option>
                <option>Grill House</option>
                <option>Urban Bites</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4f555d]" />
            </span>
          </label>
        </div>

        {error ? <p className="rounded-[6px] bg-red-50 px-3 py-2 text-[12px] font-semibold text-red-600">{error}</p> : null}

        <PrimaryButton className="h-11 w-full" icon={Check}>
          {mode === 'edit' ? 'Save Changes' : 'Add Employee'}
        </PrimaryButton>
      </form>
    </Modal>
  );
}
