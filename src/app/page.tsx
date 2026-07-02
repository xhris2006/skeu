import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import BottomNav from '@/components/layout/BottomNav'
import CartSidebar from '@/components/shop/CartSidebar'
import HeroSection from '@/components/shop/HeroSection'
import CategoryCircles from '@/components/shop/CategoryCircles'
import ProductGrid from '@/components/shop/ProductGrid'
import PromoBanner from '@/components/shop/PromoBanner'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <CartSidebar />

      <main className="pb-20 md:pb-0">
        <HeroSection />

        <div className="gradient-brand text-white py-3 overflow-hidden">
          <div className="flex gap-12 animate-[marquee_20s_linear_infinite] whitespace-nowrap text-sm font-medium tracking-wide">
            {Array(4)
              .fill(['Vegan', 'Naturel', 'Cruelty-Free', 'Dermatologiquement testé', 'Livraison rapide', 'Paiement Mobile Money'])
              .flat()
              .map((text, index) => (
                <span key={index}>
                  {text}&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
                </span>
              ))}
          </div>
        </div>

        <CategoryCircles />

        <ProductGrid
          title="Nos Glow Heroes"
          subtitle="Les produits qui subliment votre peau"
          query="?featured=true"
          viewAllHref="/products"
          maxItems={8}
        />

        <PromoBanner />

        <ProductGrid
          title="Best Sellers"
          subtitle="Les chouchous de nos clientes"
          query="?badge=Best+Seller"
          viewAllHref="/products?badge=Best+Seller"
          maxItems={4}
        />

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="relative overflow-hidden rounded-3xl">
            <Image
              src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1400&q=80&auto=format&fit=crop"
              alt="Beauté consciente SKEU"
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-violet-950/90 via-violet-900/70 to-violet-800/40" />
            <div className="relative px-8 py-16 sm:px-14 sm:py-20 max-w-2xl">
              <h2 className="font-display text-4xl sm:text-5xl font-light mb-3 text-white">
                Beauty That <span className="font-semibold italic text-violet-200">Loves</span> Your Skin Back
              </h2>
              <p className="text-violet-100/90 mb-8 text-sm sm:text-base leading-relaxed">
                Nous redéfinissons la beauté avec des produits conscients et puissants,
                formulés pour toutes les peaux et testés dermatologiquement.
              </p>
              <Link
                href="/products"
                className="inline-block bg-white text-violet-800 font-semibold text-sm px-7 py-3 rounded-full hover:shadow-xl hover:shadow-violet-900/40 transition-all"
              >
                Voir tous les produits
              </Link>
            </div>
          </div>
        </section>

        <ProductGrid
          title="Nouveautés"
          subtitle="Les dernières arrivées"
          query="?badge=New"
          viewAllHref="/products?badge=New"
          maxItems={4}
        />
      </main>

      <Footer />
      <BottomNav />
    </>
  )
}
