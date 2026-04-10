import SectionTitle from '@/components/SectionTitle';

export default function BreedingPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <SectionTitle title="Breeding Philosophy" subtitle="The science and art behind Terrie Loft's elite birds." centered />

      <section className="mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Terrie&apos;s Method</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Every pairing at Terrie Loft is deliberate. We evaluate potential breeders on four core traits:
              speed, homing ability, stamina, and conformation. No bird enters the breeding program without
              a proven track record or documented ancestry demonstrating these traits.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              We use a careful blend of line-breeding (to fix desirable traits from Pats&apos; foundation birds)
              and strategic outcrossing (to maintain genetic vigour and avoid inbreeding depression).
              Each season&apos;s pairings are planned months in advance, based on analysis of performance data.
            </p>
            <ul className="space-y-3">
              {[
                'Selection based on verifiable race performance over minimum 3 seasons',
                'Pedigree analysis to 4+ generations before any pairing decision',
                'Balance of line-breeding and outcrossing to maintain health and vigour',
                'Regular evaluation of offspring to validate breeding decisions',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-gray-700 text-sm">
                  <span className="text-blue-500 mt-0.5 shrink-0">✓</span>{item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-blue-50 rounded-2xl p-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Selection Criteria</h3>
            <div className="space-y-4">
              {[
                { trait: 'Speed', desc: 'Documented race velocities and finishing positions across multiple seasons.' },
                { trait: 'Homing Instinct', desc: 'Consistent return rates even under adverse weather conditions.' },
                { trait: 'Stamina', desc: 'Performance in long-distance events (500km+).' },
                { trait: 'Conformation', desc: 'Physical structure supporting efficient flight mechanics.' },
              ].map((c) => (
                <div key={c.trait} className="bg-white rounded-lg p-3 border border-blue-100">
                  <p className="font-semibold text-blue-800 text-sm">{c.trait}</p>
                  <p className="text-gray-600 text-xs mt-1">{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mb-16 bg-amber-50 rounded-2xl p-8 md:p-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Understanding Pigeon Genetics</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Genetics in pigeon breeding is about understanding heritability — how reliably traits pass from
          parent to offspring. Not all desirable traits are equally heritable, and understanding this
          informs smarter breeding decisions.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          At Terrie Loft, we track heritability by comparing offspring performance to parent benchmarks.
          Over time, this builds a rich dataset that guides future pairings with increasing precision.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
          {[
            { title: 'Pedigree Depth', desc: 'We trace ancestry 4+ generations, giving buyers a comprehensive genetic picture.' },
            { title: 'Performance Tracking', desc: 'Race results feed back into breeding decisions, closing the loop between genetics and outcomes.' },
            { title: 'Health Screening', desc: 'Regular testing ensures the gene pool remains free of hereditary health issues.' },
          ].map((card) => (
            <div key={card.title} className="bg-white rounded-xl p-4 border border-amber-100 shadow-sm">
              <h3 className="font-semibold text-gray-900 text-sm mb-2">{card.title}</h3>
              <p className="text-gray-600 text-xs">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Loft Management</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {[
            { icon: '🧹', title: 'Hygiene', desc: 'Lofts are cleaned daily. Deep sanitation is performed monthly. Biosecurity protocols protect against disease introduction.' },
            { icon: '🌾', title: 'Nutrition', desc: 'A balanced, season-appropriate diet with premium grains, supplements, and clean water. Diet is adjusted for training, racing, and breeding phases.' },
            { icon: '🏃', title: 'Training', desc: 'Birds undergo progressive distance training from young. Training tosses are recorded and analysed for early performance indicators.' },
            { icon: '🩺', title: 'Veterinary Care', desc: 'Regular health checks, vaccination schedule (PMV, Paratyphoid, Salmonella), and parasite control are maintained year-round.' },
          ].map((item) => (
            <div key={item.title} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex gap-4">
              <div className="text-3xl shrink-0">{item.icon}</div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
