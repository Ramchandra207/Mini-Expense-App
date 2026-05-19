import { useCallback, useEffect, useState } from 'react';
import { transactionsAPI } from '../services/api';
import toast from 'react-hot-toast';

export default function useTransactions(initialFilters = {}) {
  const [data, setData] = useState([]);
  const [totals, setTotals] = useState({ income: 0, expense: 0, balance: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState(initialFilters);

  const fetchAll = useCallback(async () => {
    try {
      setLoading(true); setError(null);
      const res = await transactionsAPI.list(filters);
      setData(res.data.data); setTotals(res.data.totals);
    } catch (err) {
      setError(err.message || 'Failed to load'); toast.error('Failed to load transactions');
    } finally { setLoading(false); }
  }, [filters]);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const add = async (transactionData) => {
    try {
      await transactionsAPI.create(transactionData);
      toast.success('Transaction added');
      fetchAll();
      return true;
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.response?.data?.errors?.[0]?.msg || 'Failed to add transaction';
      toast.error(errorMsg);
      return false;
    }
  };

  const remove = async (id) => {
    try { await transactionsAPI.remove(id); toast.success('Transaction deleted'); fetchAll(); }
    catch { toast.error('Delete failed'); }
  };

  return { data, totals, loading, error, filters, setFilters, refresh: fetchAll, add, remove };
}
