import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import TransactionForm from '../components/TransactionForm';
import { transactionsAPI } from '../services/api';

export default function AddTransaction() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const handle = async (data) => {
    try {
      setSubmitting(true);
      await transactionsAPI.create(data);
      toast.success('Transaction added');
      navigate('/transactions');
    } catch (err) {
      toast.error(err.response?.data?.errors?.[0] || 'Failed to add');
    } finally { setSubmitting(false); }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold">Add Transaction</h1>
      <TransactionForm onSubmit={handle} submitting={submitting}/>
    </motion.div>
  );
}
