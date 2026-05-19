import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { CATEGORIES } from '../utils/format';

const empty = {
  title: '', description: '', amount: '', type: 'expense',
  date: new Date().toISOString().slice(0, 10),
  category: 'Other', priority: 'medium', status: 'completed',
};

export default function TransactionForm({ initial, onSubmit, submitting }) {
  const [form, setForm] = useState(empty);

  useEffect(() => {
    if (initial) setForm({ ...initial, date: initial.date?.slice(0,10) });
  }, [initial]);

  const change = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return toast.error('Title is required');
    if (!form.amount || Number(form.amount) <= 0) return toast.error('Amount must be positive');
    if (!form.date) return toast.error('Date is required');
    onSubmit({ ...form, amount: Number(form.amount) });
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
      onSubmit={submit} className="card p-6 grid grid-cols-1 md:grid-cols-2 gap-4"
    >
      <div className="md:col-span-2">
        <label className="text-sm font-medium">Title</label>
        <input name="title" value={form.title} onChange={change} className="input mt-1" placeholder="e.g. Grocery shopping"/>
      </div>
      <div className="md:col-span-2">
        <label className="text-sm font-medium">Description</label>
        <textarea name="description" value={form.description} onChange={change} rows="2" className="input mt-1" placeholder="Optional notes"/>
      </div>
      <div>
        <label className="text-sm font-medium">Amount</label>
        <input name="amount" type="number" step="0.01" min="0" value={form.amount} onChange={change} className="input mt-1"/>
      </div>
      <div>
        <label className="text-sm font-medium">Date</label>
        <input name="date" type="date" value={form.date} onChange={change} className="input mt-1"/>
      </div>
      <div>
        <label className="text-sm font-medium">Type</label>
        <select name="type" value={form.type} onChange={change} className="input mt-1">
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>
      <div>
        <label className="text-sm font-medium">Category</label>
        <select name="category" value={form.category} onChange={change} className="input mt-1">
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
      </div>
      <div>
        <label className="text-sm font-medium">Priority</label>
        <select name="priority" value={form.priority} onChange={change} className="input mt-1">
          <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
        </select>
      </div>
      <div>
        <label className="text-sm font-medium">Status</label>
        <select name="status" value={form.status} onChange={change} className="input mt-1">
          <option value="completed">Completed</option><option value="pending">Pending</option>
        </select>
      </div>
      <div className="md:col-span-2 flex justify-end">
        <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
          disabled={submitting} className="btn-primary disabled:opacity-60">
          {submitting ? 'Saving...' : 'Save Transaction'}
        </motion.button>
      </div>
    </motion.form>
  );
}
