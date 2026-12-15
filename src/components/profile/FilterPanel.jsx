import { RotateCcw } from 'lucide-react';
import { Input, Select } from '../ui/FormControls';
import Button from '../ui/Button';
import { LOOKING_FOR, MARITAL_STATUS, RELIGIONS, EDUCATION, PROFESSIONS, MOTHER_TONGUES, DIET } from '../../data/options';

export const EMPTY_FILTERS = { q: '', lookingFor: '', ageMin: '', ageMax: '', location: '', education: '', profession: '', religion: '', community: '', motherTongue: '', maritalStatus: '', diet: '' };

export default function FilterPanel({ filters, onChange, onClear, onApply }) {
  const set = (e) => onChange({ ...filters, [e.target.name]: e.target.value });
  return (
    <form onSubmit={(e) => { e.preventDefault(); onApply(); }} className="filter-panel space-y-4" aria-label="Search filters">
      <div className="flex items-center justify-between">
        <h2 className="filter-title">Filters</h2>
        <button type="button" onClick={onClear} className="filter-clear flex items-center gap-1"><RotateCcw size={13} />Clear</button>
      </div>
      <Select label="Looking for" name="lookingFor" value={filters.lookingFor} onChange={set} options={LOOKING_FOR} placeholder="Bride or groom" />
      <div className="grid grid-cols-2 gap-3">
        <Input label="Age from" name="ageMin" type="number" min="18" max="80" value={filters.ageMin} onChange={set} />
        <Input label="Age to" name="ageMax" type="number" min="18" max="80" value={filters.ageMax} onChange={set} />
      </div>
      <Input label="Location" name="location" value={filters.location} onChange={set} placeholder="City, state or country" />
      <Select label="Education" name="education" value={filters.education} onChange={set} options={EDUCATION} placeholder="Any education" />
      <Select label="Occupation" name="profession" value={filters.profession} onChange={set} options={PROFESSIONS} placeholder="Any occupation" />
      <Select label="Religion" name="religion" value={filters.religion} onChange={set} options={RELIGIONS} placeholder="Any religion" />
      <Input label="Community" name="community" value={filters.community} onChange={set} />
      <Select label="Mother tongue" name="motherTongue" value={filters.motherTongue} onChange={set} options={MOTHER_TONGUES} placeholder="Any language" />
      <Select label="Marital status" name="maritalStatus" value={filters.maritalStatus} onChange={set} options={MARITAL_STATUS} placeholder="Any status" />
      <Select label="Diet" name="diet" value={filters.diet} onChange={set} options={DIET} placeholder="Any diet" />
      <div className="flex gap-2"><Button type="submit" className="flex-1">Apply filters</Button><Button variant="outline" onClick={onClear} className="filter-clear-btn">Clear</Button></div>
    </form>
  );
}
