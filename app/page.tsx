import Link from 'next/link';
import { getFeaturedBirds } from '@/lib/birds';
import BirdCard from '@/components/BirdCard';
import EnquiryForm from '@/components/EnquiryForm';

export default function HomePage() {
  const featuredBirds = getFeaturedBirds();

  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-blue-200 text-sm font-semibold uppercase tracking-widest mb-4">Terrie Loft</p>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
            World-Class Racing &amp;<br />Show Pigeons
          </h1>
          <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Pats&apos; legendary bloodlines, perfected by Terrie – the next generation of elite pigeon breeding.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/birds" className="inline-flex items-center justify-center px-7 py-3.5 bg-amber-500 text-white font-semibold rounded-lg hover:bg-amber-600 transition-colors text-lg">
              Browse Birds
            </Link>
            <a href="#enquiry" className="inline-flex items-center justify-center px-7 py-3.5 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-900 transition-colors text-lg">
              Custom Breeding Enquiry
            </a>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Why Terrie Loft?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '🏆', title: 'Elite Bloodlines', desc: "Deep pedigrees with verified race wins and show champion ancestry, tracing back to Pats' legendary birds." },
              { icon: '📊', title: 'Proven Performance', desc: "Every bird's race results and show standings are documented and available on request." },
              { icon: '❤️', title: 'Health & Welfare First', desc: 'Strict veterinary care, clean loft management, optimal nutrition, and vaccination programs.' },
              { icon: '🌍', title: 'Worldwide Buyers', desc: 'We supply serious buyers globally. Export options considered where legally permitted.' },
            ].map((card) => (
              <div key={card.title} className="bg-white rounded-xl shadow-sm p-6 text-center border border-gray-100">
                <div className="text-4xl mb-4">{card.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{card.title}</h3>
                <p className="text-sm text-gray-600">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why pedigree matters */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Pedigree, Performance &amp; Health Transparency Matter</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-4">
            Buying a pigeon is an investment in genetics. At Terrie Loft, every bird comes with full ancestry documentation,
            performance history, and health records — so you know exactly what you&apos;re getting.
          </p>
          <p className="text-gray-600 leading-relaxed">
            We believe serious buyers deserve serious information. Our commitment to transparency means no surprises,
            and a lifelong relationship built on trust and results.
          </p>
        </div>
      </section>

      {/* Featured Birds */}
      {featuredBirds.length > 0 && (
        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900">Featured Birds</h2>
              <p className="mt-2 text-lg text-gray-600">Exceptional birds currently available</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredBirds.map((bird) => (
                <BirdCard key={bird.id} bird={bird} />
              ))}
            </div>
            <div className="text-center mt-8">
              <Link href="/birds" className="inline-flex items-center justify-center px-7 py-3 bg-blue-700 text-white font-semibold rounded-lg hover:bg-blue-800 transition-colors">
                View All Birds →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Enquiry form */}
      <section id="enquiry" className="py-16 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Custom Pairing Enquiry</h2>
            <p className="mt-2 text-gray-600">Looking for something specific? Let us know and we&apos;ll find the perfect match.</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-8">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
