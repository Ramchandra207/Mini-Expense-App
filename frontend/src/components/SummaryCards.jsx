import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { formatCurrency } from '../utils/format';

const cards = [
  { key: 'income',  label: 'Total Income',  icon: TrendingUp,   color: 'from-emerald-500 to-teal-500' },
  { key: 'expense', label: 'Total Expense', icon: TrendingDown, color: 'from-rose-500 to-pink-500' },
  { key: 'balance', label: 'Balance',       icon: Wallet,       color: 'from-indigo-500 to-violet-500' },
];

export default function SummaryCards({ totals }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {cards.map((c, i) => {
        const Icon = c.icon;
        return (
          <motion.div
            key={c.key}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -4 }}
            className="card p-5 overflow-hidden relative"
          >
            <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full bg-gradient-to-br ${c.color} opacity-20`} />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">{c.label}</p>
                <p className="text-2xl font-bold mt-1">{formatCurrency(totals[c.key])}</p>
              </div>
              <div className={`p-3 rounded-xl bg-gradient-to-br ${c.color} text-white`}>
                <Icon size={20}/>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
