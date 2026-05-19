import { Search } from 'lucide-react';
import { CATEGORIES } from '../utils/format';

export default function Filters({ filters, setFilters }) {
  const set = (k, v) => setFilters(f => ({ ...f, [k]: v || undefined }));

  return (
    <div className="card p-4 grid grid-cols-1 md:grid-cols-5 gap-3">
      <div className="md:col-span-2 relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
        <input className="input pl-9" placeholder="Search by title..."
          value={filters.search || ''} onChange={e => set('search', e.target.value)}/>
      </div>
      <select className="input" value={filters.type || ''} onChange={e => set('type', e.target.value)}>
        <option value="">All Types</option><option value="income">Income</option><option value="expense">Expense</option>
      </select>
      <select className="input" value={filters.category || ''} onChange={e => set('category', e.target.value)}>
        <option value="">All Categories</option>
        {CATEGORIES.map(c => <option key={c}>{c}</option>)}
      </select>
      <select className="input" value={filters.priority || ''} onChange={e => set('priority', e.target.value)}>
        <option value="">All Priorities</option>
        <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
      </select>
    </div>
  );
}
