import React, { useState } from 'react';
import { X } from 'lucide-react';
import { DepartmentKey, InterventionRecord } from '../types/grievance';
import { DEPARTMENT_LABELS } from '../data/syntheticData';

interface NewInterventionModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (record: Omit<InterventionRecord, 'id' | 'updatedAt'>) => void;
}

export const NewInterventionModal: React.FC<NewInterventionModalProps> = ({
  open,
  onClose,
  onSubmit,
}) => {
  const [title, setTitle] = useState('');
  const [department, setDepartment] = useState<Exclude<DepartmentKey, 'all'>>('water');
  const [district, setDistrict] = useState('Bhopal');
  const [owner, setOwner] = useState('');
  const [notes, setNotes] = useState('');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !owner.trim()) return;
    onSubmit({
      title: title.trim(),
      department,
      departmentLabel: DEPARTMENT_LABELS[department],
      district: district.trim() || 'Bhopal',
      owner: owner.trim(),
      status: 'review',
      repeatTrendLabel: 'Pending',
      repeatDeltaPct: null,
      notes: notes.trim() || 'Logged by officer for field verification.',
    });
    setTitle('');
    setOwner('');
    setNotes('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Log preventive intervention"
    >
      <div
        className="fixed inset-0 bg-[#071c2d]/50 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-lg bg-white rounded-xl border border-slate-200 shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 className="text-[16px] font-bold text-[#10283b]">
              Log preventive intervention
            </h2>
            <p className="text-[12.5px] text-slate-500 mt-0.5">
              Add a human-verified field action to the intervention tracker.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label htmlFor="int-title" className="block text-[12.5px] font-medium text-slate-700 mb-1.5">
              Intervention title
            </label>
            <input
              id="int-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Inspect distribution main pressure in Zone 18"
              className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-[13.5px] text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="int-dept" className="block text-[12.5px] font-medium text-slate-700 mb-1.5">
                Department
              </label>
              <select
                id="int-dept"
                value={department}
                onChange={(e) => setDepartment(e.target.value as Exclude<DepartmentKey, 'all'>)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-[13.5px] text-slate-900 bg-white focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
              >
                <option value="water">Water supply</option>
                <option value="power">Electricity</option>
                <option value="roads">Roads</option>
                <option value="public_service">Public service</option>
              </select>
            </div>
            <div>
              <label htmlFor="int-district" className="block text-[12.5px] font-medium text-slate-700 mb-1.5">
                District
              </label>
              <select
                id="int-district"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-[13.5px] text-slate-900 bg-white focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
              >
                <option value="Bhopal">Bhopal</option>
                <option value="Indore">Indore</option>
                <option value="Jabalpur">Jabalpur</option>
                <option value="Gwalior">Gwalior</option>
                <option value="Ujjain">Ujjain</option>
                <option value="Sagar">Sagar</option>
                <option value="Rewa">Rewa</option>
                <option value="Satna">Satna</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="int-owner" className="block text-[12.5px] font-medium text-slate-700 mb-1.5">
              Assigned zone / owner
            </label>
            <input
              id="int-owner"
              type="text"
              required
              value={owner}
              onChange={(e) => setOwner(e.target.value)}
              placeholder="e.g., Bhopal Kolar subdivision"
              className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-[13.5px] text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
            />
          </div>

          <div>
            <label htmlFor="int-notes" className="block text-[12.5px] font-medium text-slate-700 mb-1.5">
              Verification scope & notes
            </label>
            <textarea
              id="int-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Outline what field engineers should check before closing..."
              className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-[13.5px] text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20 resize-none"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-[13px] font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-[13px] font-semibold text-white bg-[#0c3148] hover:bg-[#124260] rounded-lg transition-colors whitespace-nowrap"
            >
              Save intervention
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
