import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import TransactionForm from '../components/TransactionForm';
import { transactionsAPI } from '../services/api';
import { Loading, ErrorBox } from '../components/States';

export default function EditTransaction() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initial, setInitial] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    (async () => {
      try { const res = await transactionsAPI.get(id); setInitial(res.data); }
      catch { setError('Could not load transaction'); }
      finally { setLoading(false); }
    })();
  }, [id]);

  const handle = async (data) => {
    try {
      setSubmitting(true);
      await transactionsAPI.update(id, data);
      toast.success('Transaction updated');
      navigate('/transactions');
    } catch (err) {
      toast.error(err.response?.data?.errors?.[0] || 'Update failed');
    } finally { setSubmitting(false); }
  };

  if (loading) return <Loading/>;
  if (error) return <ErrorBox message={error}/>;

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold">Edit Transaction</h1>
      <TransactionForm initial={initial} onSubmit={handle} submitting={submitting}/>
    </motion.div>
  );
}
