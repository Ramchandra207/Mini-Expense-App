import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import useTransactions from '../hooks/useTransactions';
import SummaryCards from '../components/SummaryCards';
import TransactionList from '../components/TransactionList';
import { Loading, Empty, ErrorBox } from '../components/States';

export default function Dashboard() {
  const { data, totals, loading, error, remove } = useTransactions();
  const recent = data.slice(0, 5);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-slate-500 mt-1">An overview of your income, expenses and balance.</p>
      </header>

      <SummaryCards totals={totals} />

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Recent Transactions</h2>
          <Link to="/transactions" className="text-sm text-brand-600 hover:underline">View all →</Link>
        </div>
        {loading ? <Loading/> : error ? <ErrorBox message={error}/> :
          recent.length === 0 ? <Empty/> : <TransactionList items={recent} onDelete={remove}/>}
      </section>
    </motion.div>
  );
}
