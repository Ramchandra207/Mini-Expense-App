import { motion } from 'framer-motion';
import { Inbox, AlertCircle, Loader2 } from 'lucide-react';

export const Loading = () => (
  <div className="card p-10 flex flex-col items-center gap-3 text-slate-500">
    <Loader2 className="animate-spin" size={28}/> Loading...
  </div>
);

export const Empty = ({ message = 'No transactions yet.' }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card p-10 flex flex-col items-center gap-3 text-slate-500">
    <Inbox size={36}/> <p>{message}</p>
  </motion.div>
);

export const ErrorBox = ({ message }) => (
  <div className="card p-6 flex items-center gap-3 text-rose-600">
    <AlertCircle/> {message || 'Something went wrong'}
  </div>
);
