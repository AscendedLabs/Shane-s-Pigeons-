import SectionTitle from '@/components/SectionTitle';

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <SectionTitle title="About Terrie Loft" subtitle="A story of legacy, passion, and the next generation." centered />

      <section className="mb-16">
        <div className="bg-blue-50 rounded-2xl p-8 md:p-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">🕊️ Pats&apos; Legacy</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Pat was one of the most decorated pigeon breeders of his era. Over four decades, he meticulously refined bloodlines
            that produced champions at the national and international level. His birds were known for their extraordinary homing
            instinct, endurance, and consistent performance across distances from 200 to 1000km.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Pat&apos;s approach was never about shortcuts. Every pairing was deliberate, documented, and data-driven.
            He kept meticulous records of each bird&apos;s health, parentage, and race results — building a library
            of genetic knowledge that spanned generations.
          </p>
          <div className="grid grid-cols-3 gap-4 mt-6">
            {['40+ Years Breeding', 'National Champions', 'Internationally Recognised'].map((stat) => (
              <div key={stat} className="text-center p-4 bg-white rounded-xl shadow-sm">
                <p className="font-semibold text-blue-700 text-sm">{stat}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">🌟 Terrie: The Next Generation</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Terrie grew up surrounded by Pat&apos;s loft, absorbing a lifetime of accumulated wisdom from one of the
              sport&apos;s true masters. Under Pat&apos;s mentorship, Terrie didn&apos;t just learn the art of breeding —
              they learned the science.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Combining Pat&apos;s time-tested methods with modern data analysis, genetic insights, and digital record-keeping,
              Terrie has elevated the loft to a new level. Every breeding decision is backed by generations of data and
              a deep understanding of heritability, selection, and long-term genetic health.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Today, Terrie Loft stands as a benchmark for serious buyers worldwide — offering birds with unmatched
              transparency in pedigree, performance, and health.
            </p>
          </div>
          <div className="bg-amber-50 rounded-2xl p-8 text-center">
            <div className="text-6xl mb-4">🏆</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Tradition Meets Innovation</h3>
            <p className="text-gray-600 text-sm">Pat&apos;s decades of refined bloodlines, now managed with modern genetic insight and data-driven selection.</p>
          </div>
        </div>
      </section>

      <section className="mb-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Our Values</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { icon: '🤝', title: 'Transparency', desc: 'Full pedigree, health, and performance records for every bird we sell.' },
            { icon: '❤️', title: 'Welfare', desc: 'Birds are bred in optimal conditions with the highest standard of care and veterinary oversight.' },
            { icon: '🔗', title: 'Long-Term Relationships', desc: 'We support buyers long after the sale — advice, breeding guidance, and ongoing community.' },
          ].map((v) => (
            <div key={v.title} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
              <div className="text-3xl mb-3">{v.icon}</div>
              <h3 className="font-semibold text-gray-900 mb-2">{v.title}</h3>
              <p className="text-sm text-gray-600">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">What Buyers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { quote: "The birds I purchased from Terrie Loft have been outstanding — exactly as described, with impeccable pedigrees. Our loft hasn't been the same since.", name: "J. Müller", location: "Germany" },
            { quote: "Terrie's transparency and knowledge blew me away. The pedigree documentation was more thorough than anything I've seen from other breeders.", name: "R. van der Berg", location: "South Africa" },
          ].map((t) => (
            <div key={t.name} className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <p className="text-gray-700 italic mb-4">&quot;{t.quote}&quot;</p>
              <p className="font-semibold text-gray-900 text-sm">{t.name} — <span className="text-gray-500 font-normal">{t.location}</span></p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
