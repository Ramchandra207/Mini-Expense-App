import { Link } from 'react-router-dom';
export default function NotFound() {
  return (
    <div className="text-center py-20">
      <h1 className="text-5xl font-bold">404</h1>
      <p className="text-slate-500 mt-2">Page not found.</p>
      <Link to="/" className="btn-primary mt-6 inline-flex">Back to dashboard</Link>
    </div>
  );
}
