import { PedigreeAncestor } from '@/lib/types';

interface PedigreeListProps {
  ancestors: PedigreeAncestor[];
}

export default function PedigreeList({ ancestors }: PedigreeListProps) {
  const byGeneration: Record<number, PedigreeAncestor[]> = {};
  ancestors.forEach((a) => {
    if (!byGeneration[a.generation]) byGeneration[a.generation] = [];
    byGeneration[a.generation].push(a);
  });

  const genLabels: Record<number, string> = {
    1: 'Parents',
    2: 'Grandparents',
    3: 'Great-Grandparents',
    4: 'Great-Great-Grandparents',
  };

  const generations = Object.keys(byGeneration).map(Number).sort();

  if (generations.length === 0) {
    return <p className="text-gray-500 italic">No pedigree information available.</p>;
  }

  return (
    <div className="space-y-6">
      {generations.map((gen) => (
        <div key={gen}>
          <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
            {genLabels[gen] || `Generation ${gen}`}
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {byGeneration[gen].map((ancestor) => (
              <div key={ancestor.id} className="bg-blue-50 rounded-lg p-3 border border-blue-100">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">{ancestor.name}</p>
                    {ancestor.ringNumber && (
                      <p className="text-xs text-gray-500">{ancestor.ringNumber}</p>
                    )}
                  </div>
                </div>
                {ancestor.achievements && ancestor.achievements.length > 0 && (
                  <ul className="mt-2 space-y-1">
                    {ancestor.achievements.map((ach, i) => (
                      <li key={i} className="text-xs text-blue-700 flex items-center gap-1">
                        <span>🏆</span> {ach}
                      </li>
                    ))}
                  </ul>
                )}
                {ancestor.notes && (
                  <p className="mt-1 text-xs text-gray-600 italic">{ancestor.notes}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
