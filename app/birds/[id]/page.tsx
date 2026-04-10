import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getBirdById, getAllBirds } from '@/lib/birds';
import StatusBadge from '@/components/StatusBadge';
import Tag from '@/components/Tag';
import PedigreeList from '@/components/PedigreeList';
import EnquiryModal from '@/components/EnquiryModal';

export async function generateStaticParams() {
  const birds = getAllBirds();
  return birds.map((b) => ({ id: b.id }));
}

export default async function BirdDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const bird = getBirdById(id);
  if (!bird) notFound();

  const typeColors: Record<string, 'blue' | 'green' | 'amber' | 'red' | 'gray'> = {
    racing: 'blue', show: 'amber', stock: 'green', other: 'gray',
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <Link href="/birds" className="text-blue-600 hover:underline text-sm mb-6 inline-block">← Back to all birds</Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Images */}
        <div>
          <div className="relative h-96 rounded-xl overflow-hidden shadow-lg">
            <Image src={bird.mainImageUrl} alt={bird.name} fill className="object-cover" priority />
          </div>
          {bird.galleryImageUrls && bird.galleryImageUrls.length > 0 && (
            <div className="grid grid-cols-4 gap-2 mt-3">
              {bird.galleryImageUrls.map((url, i) => (
                <div key={i} className="relative h-20 rounded-lg overflow-hidden">
                  <Image src={url} alt={`${bird.name} gallery ${i + 1}`} fill className="object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <div className="flex items-start justify-between flex-wrap gap-2 mb-4">
            <h1 className="text-3xl font-extrabold text-gray-900">{bird.name}</h1>
            <StatusBadge status={bird.status} />
          </div>
          <p className="text-gray-500 text-sm mb-4">Ring: {bird.ringNumber}</p>
          <div className="flex flex-wrap gap-2 mb-6">
            <Tag color={typeColors[bird.breedType]}>{bird.breedType.charAt(0).toUpperCase() + bird.breedType.slice(1)}</Tag>
            <Tag color="gray">{bird.sex.charAt(0).toUpperCase() + bird.sex.slice(1)}</Tag>
            <Tag color="gray">{bird.color}</Tag>
            {bird.exportEligible && <Tag color="green">Export Eligible</Tag>}
          </div>

          <div className="grid grid-cols-2 gap-3 mb-6 text-sm">
            {bird.dateOfBirth && <div><span className="text-gray-500">Date of Birth:</span> <span className="font-medium">{bird.dateOfBirth}</span></div>}
            {bird.weightGrams && <div><span className="text-gray-500">Weight:</span> <span className="font-medium">{bird.weightGrams}g</span></div>}
          </div>

          {bird.price ? (
            <p className="text-3xl font-bold text-blue-700 mb-4">{bird.currency || 'USD'} {bird.price.toLocaleString()}</p>
          ) : null}

          <p className="text-gray-700 leading-relaxed mb-6">{bird.description}</p>

          <p className="text-xs text-gray-400 italic mb-6">Sales and shipping are subject to applicable local and international regulations; some destinations may not be available.</p>

          {bird.status === 'available' ? (
            <EnquiryModal birdId={bird.id} birdName={bird.name} />
          ) : (
            <div className="p-4 bg-gray-100 rounded-lg text-center">
              <p className="text-gray-600 font-medium mb-2">This bird is {bird.status}.</p>
              <Link href="/birds" className="text-blue-600 hover:underline text-sm">See other available birds →</Link>
            </div>
          )}
        </div>
      </div>

      {/* Pedigree */}
      {bird.pedigreeAncestors && bird.pedigreeAncestors.length > 0 && (
        <section className="mt-12 bg-white rounded-xl shadow-sm border border-gray-100 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Pedigree</h2>
          <PedigreeList ancestors={bird.pedigreeAncestors} />
        </section>
      )}

      {/* Performance */}
      {bird.performanceNotes && bird.performanceNotes.length > 0 && (
        <section className="mt-8 bg-blue-50 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Performance Notes</h2>
          <ul className="space-y-2">
            {bird.performanceNotes.map((note, i) => (
              <li key={i} className="flex items-start gap-2 text-gray-700"><span className="text-blue-500 mt-0.5">🏁</span>{note}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Health */}
      {bird.healthNotes && bird.healthNotes.length > 0 && (
        <section className="mt-8 bg-green-50 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Health &amp; Welfare</h2>
          <ul className="space-y-2">
            {bird.healthNotes.map((note, i) => (
              <li key={i} className="flex items-start gap-2 text-gray-700"><span className="text-green-500 mt-0.5">✓</span>{note}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
