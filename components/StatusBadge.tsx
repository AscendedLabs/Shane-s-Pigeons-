import { BirdStatus } from '@/lib/types';

interface StatusBadgeProps {
  status: BirdStatus;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const config = {
    available: { label: 'Available', className: 'bg-green-100 text-green-800 border border-green-300' },
    reserved: { label: 'Reserved', className: 'bg-amber-100 text-amber-800 border border-amber-300' },
    sold: { label: 'Sold', className: 'bg-red-100 text-red-800 border border-red-300' },
  };
  const { label, className } = config[status];
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${className}`}>
      {label}
    </span>
  );
}
