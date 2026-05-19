import { motion } from 'framer-motion';
import useTransactions from '../hooks/useTransactions';
import Filters from '../components/Filters';
import TransactionList from '../components/TransactionList';
import { Loading, Empty, ErrorBox } from '../components/States';

export default function Transactions() {
  const { data, loading, error, filters, setFilters, remove } = useTransactions();

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-6">
      <h1 className="text-3xl font-bold">All Transactions</h1>
      <Filters filters={filters} setFilters={setFilters} />
      {loading ? <Loading/> : error ? <ErrorBox message={error}/> :
        data.length === 0 ? <Empty message="No transactions match your filters."/> :
        <TransactionList items={data} onDelete={remove}/>}
    </motion.div>
  );
}
