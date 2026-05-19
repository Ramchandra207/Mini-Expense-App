import { AnimatePresence, motion } from 'framer-motion';
import { Pencil, Trash2, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatCurrency, formatDate } from '../utils/format';

const priorityColor = { low: 'bg-slate-200 text-slate-700', medium: 'bg-amber-100 text-amber-700', high: 'bg-rose-100 text-rose-700' };

export default function TransactionList({ items, onDelete }) {
  const confirmDelete = (id, title) => {
    if (window.confirm(`Delete "${title}"? This cannot be undone.`)) onDelete(id);
  };

  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 dark:bg-slate-800/50 text-left">
            <tr>
              <th className="p-3">Title</th><th className="p-3">Category</th>
              <th className="p-3">Date</th><th className="p-3">Priority</th>
              <th className="p-3">Status</th><th className="p-3 text-right">Amount</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {items.map(t => (
                <motion.tr key={t._id}
                  initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="border-t border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/40"
                >
                  <td className="p-3">
                    <div className="flex items-center gap-2 font-medium">
                      {t.type === 'income'
                        ? <ArrowUpRight className="text-emerald-500" size={16}/>
                        : <ArrowDownRight className="text-rose-500" size={16}/>}
                      {t.title}
                    </div>
                    {t.description && <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{t.description}</p>}
                  </td>
                  <td className="p-3">{t.category}</td>
                  <td className="p-3 whitespace-nowrap">{formatDate(t.date)}</td>
                  <td className="p-3"><span className={`text-xs px-2 py-0.5 rounded-full ${priorityColor[t.priority]}`}>{t.priority}</span></td>
                  <td className="p-3"><span className={`text-xs px-2 py-0.5 rounded-full ${t.status==='completed'?'bg-emerald-100 text-emerald-700':'bg-amber-100 text-amber-700'}`}>{t.status}</span></td>
                  <td className={`p-3 text-right font-semibold ${t.type === 'income' ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                  </td>
                  <td className="p-3 text-right">
                    <div className="flex justify-end gap-1">
                      <Link to={`/edit/${t._id}`} className="btn-ghost p-2"><Pencil size={14}/></Link>
                      <button onClick={() => confirmDelete(t._id, t.title)} className="btn-danger p-2"><Trash2 size={14}/></button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  );
}
