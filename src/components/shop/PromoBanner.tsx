import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function PromoBanner() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="relative overflow-hidden rounded-3xl min-h-[220px] flex flex-col justify-between p-8">
          <Image
            src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80&auto=format&fit=crop"
            alt="Soins du visage en promotion"
            fill
            sizes="(max-width: 640px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-amber-500/95 via-orange-500/80 to-orange-400/40" />
          <div className="relative">
            <p className="text-white/80 text-xs font-semibold uppercase tracking-widest mb-1">Offre limitée</p>
            <h3 className="text-white font-display text-4xl sm:text-5xl font-bold leading-none">
              50%
              <br />
              <span className="text-3xl sm:text-4xl">OFF</span>
            </h3>
            <p className="text-white/90 text-sm mt-2">Soins du visage sélectionnés</p>
          </div>
          <Link
            href="/products?badge=50%25+OFF"
            className="relative self-start mt-4 bg-white text-orange-600 text-xs font-bold px-5 py-2 rounded-full hover:shadow-lg transition-shadow inline-flex items-center gap-2"
          >
            Acheter maintenant <ArrowRight size={14} />
          </Link>
        </div>

        <div className="relative overflow-hidden rounded-3xl min-h-[220px] flex flex-col justify-between p-8">
          <Image
            src="https://images.unsplash.com/photo-1612817288484-6f916006741a?w=800&q=80&auto=format&fit=crop"
            alt="Collection clean et vegan"
            fill
            sizes="(max-width: 640px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-violet-800/95 via-violet-700/80 to-purple-600/40" />
          <div className="relative">
            <p className="text-violet-200 text-xs font-semibold uppercase tracking-widest mb-1">Collection</p>
            <h3 className="text-white font-display text-3xl sm:text-4xl font-bold leading-tight">
              Clean Vegan
              <br />
              Powerful
            </h3>
            <p className="text-violet-200 text-sm mt-2">Beauté consciente et efficace</p>
          </div>
          <Link
            href="/products"
            className="relative self-start mt-4 bg-white text-violet-700 text-xs font-bold px-5 py-2 rounded-full hover:shadow-lg transition-shadow inline-flex items-center gap-2"
          >
            Découvrir <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  )
}
