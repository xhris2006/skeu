import Image from 'next/image'
import Link from 'next/link'

const categories = [
  { name: 'Visage',  slug: 'visage',  image: 'photo-1556228578-8c89e6adf883' },
  { name: 'Corps',   slug: 'corps',   image: 'photo-1556760544-74068565f05c' },
  { name: 'Cheveux', slug: 'cheveux', image: 'photo-1519699047748-de8e457a634e' },
  { name: 'Lèvres',  slug: 'levres',  image: 'photo-1625093742435-6fa192b6fb10' },
  { name: 'Yeux',    slug: 'yeux',    image: 'photo-1596462502278-27bfdc403348' },
  { name: 'Parfums', slug: 'parfums', image: 'photo-1615634260167-c8cdede054de' },
  { name: 'Solaire', slug: 'solaire', image: 'photo-1576426863848-c21f53c60b19' },
  { name: 'Bio',     slug: 'bio',     image: 'photo-1612817288484-6f916006741a' },
]

export default function CategoryCircles() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="flex items-center justify-between mb-8">
        <h2 className="font-display text-3xl font-light">
          Nos <span className="text-gradient font-semibold italic">Catégories</span>
        </h2>
        <Link href="/products" className="text-sm text-violet-600 hover:text-violet-800 font-medium transition-colors">
          Tout voir
        </Link>
      </div>

      <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/products?category=${cat.slug}`}
            className="flex flex-col items-center gap-3 flex-shrink-0 group"
          >
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-violet-100 group-hover:border-violet-400 group-hover:shadow-lg group-hover:shadow-violet-100 transition-all duration-300">
              <Image
                src={`https://images.unsplash.com/${cat.image}?w=200&q=80&auto=format&fit=crop`}
                alt={cat.name}
                fill
                sizes="96px"
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-violet-900/10 group-hover:bg-violet-900/0 transition-colors" />
            </div>
            <span className="text-xs sm:text-sm font-medium text-gray-600 group-hover:text-violet-700 transition-colors text-center">
              {cat.name}
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
