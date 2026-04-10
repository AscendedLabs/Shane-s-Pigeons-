import Image from 'next/image';
import Link from 'next/link';
import { Bird } from '@/lib/types';
import StatusBadge from './StatusBadge';
import Tag from './Tag';

interface BirdCardProps {
  bird: Bird;
}

export default function BirdCard({ bird }: BirdCardProps) {
  const typeColors: Record<string, 'blue' | 'green' | 'amber' | 'red' | 'gray'> = {
    racing: 'blue',
    show: 'amber',
    stock: 'green',
    other: 'gray',
  };

  return (
    <Link href={`/birds/${bird.id}`} className="block group">
      <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
        <div className="relative h-52 w-full">
          <Image
            src={bird.mainImageUrl}
            alt={bird.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-2 right-2">
            <StatusBadge status={bird.status} />
          </div>
        </div>
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-900 truncate">{bird.name}</h3>
          <p className="text-sm text-gray-500 mb-2">{bird.ringNumber}</p>
          <div className="flex flex-wrap gap-1 mb-3">
            <Tag color={typeColors[bird.breedType]}>{bird.breedType.charAt(0).toUpperCase() + bird.breedType.slice(1)}</Tag>
            <Tag color="gray">{bird.sex.charAt(0).toUpperCase() + bird.sex.slice(1)}</Tag>
            <Tag color="gray">{bird.color}</Tag>
          </div>
          {bird.price ? (
            <p className="text-xl font-bold text-blue-700">{bird.currency || 'USD'} {bird.price.toLocaleString()}</p>
          ) : (
            <p className="text-sm text-gray-400 italic">Price on request</p>
          )}
        </div>
      </div>
    </Link>
  );
}
