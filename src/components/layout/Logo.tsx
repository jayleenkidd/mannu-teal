import { Car } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2 group">
      <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 shadow-md shadow-amber-500/20 transition-transform group-hover:scale-105">
        <Car className="h-5 w-5 text-teal-950" />
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="text-sm font-bold tracking-tight text-white">
            Mannu
          </span>
          <span className="text-[10px] font-medium tracking-widest uppercase text-amber-400">
            Tour & Travels
          </span>
        </div>
      )}
    </Link>
  );
}
