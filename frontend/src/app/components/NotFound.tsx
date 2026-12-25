import { Link } from 'react-router';
import { Home, ArrowLeft } from 'lucide-react';
import { TunnelRings } from './PageHeader';

export default function NotFound() {
  return (
    <div className="relative min-h-[calc(100vh-8rem)] flex items-center justify-center overflow-hidden">
      <TunnelRings className="left-1/2 top-1/2 h-[min(90vw,620px)] w-[min(90vw,620px)] -translate-x-1/2 -translate-y-1/2 opacity-60" orb={false} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(36,35,31,.85)_0%,rgba(36,35,31,.55)_35%,transparent_70%)]" />
      <div className="relative max-w-md mx-auto px-4 text-center">
        <h1 className="text-9xl font-bold tracking-[-.06em] text-[#f3efe7] mb-4">404</h1>
        <h2 className="text-3xl font-semibold text-[#f3efe7] mb-4">
          Page Not Found
        </h2>
        <p className="text-lg text-[#bdb5a6] mb-8">
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center px-6 py-3 bg-[#f3efe7] text-[#24231f] font-medium rounded-lg hover:bg-white transition-colors"
          >
            <Home className="mr-2" size={20} />
            Go Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center px-6 py-3 border border-white/20 text-[#cfc7b8] rounded-lg hover:border-white/40 hover:text-[#f3efe7] transition-colors"
          >
            <ArrowLeft className="mr-2" size={20} />
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}
