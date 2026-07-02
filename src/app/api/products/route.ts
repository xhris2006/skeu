import { NextRequest, NextResponse } from 'next/server'
import { connectDB } from '@/lib/db'
import Product from '@/models/Product'
import { isAdminFromRequest } from '@/lib/auth'
import { filterCatalog } from '@/data/products'

/** Regex tolérante aux accents : "levres" matche aussi "Lèvres" */
function accentInsensitive(value: string) {
  const map: Record<string, string> = {
    a: '[aàâä]', c: '[cç]', e: '[eéèêë]', i: '[iîï]', o: '[oôö]', u: '[uùûü]',
  }
  return value
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    .replace(/[aceiou]/gi, (ch) => map[ch.toLowerCase()] || ch)
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const category = searchParams.get('category')
  const badge    = searchParams.get('badge')
  const featured = searchParams.get('featured')
  const sort     = searchParams.get('sort') || 'popular'
  const limit    = parseInt(searchParams.get('limit') || '20')
  const search   = searchParams.get('q')

  const catalogFallback = () => {
    const products = filterCatalog({
      category, badge, search, sort, limit,
      featured: featured === 'true',
    })
    return NextResponse.json({ products, total: products.length, source: 'catalog' })
  }

  try {
    await connectDB()

    // Tant que la base est vide, on sert le catalogue de démonstration
    const totalInDb = await Product.estimatedDocumentCount()
    if (totalInDb === 0) return catalogFallback()

    const query: Record<string, any> = { active: true }

    if (category)  query.category = { $regex: accentInsensitive(category), $options: 'i' }
    if (badge)     query.badge    = { $regex: accentInsensitive(badge), $options: 'i' }
    if (featured === 'true') query.featured = true
    if (search)    query.$text = { $search: search }

    const sortMap: Record<string, any> = {
      popular:    { featured: -1, createdAt: -1 },
      price_asc:  { price: 1 },
      price_desc: { price: -1 },
      newest:     { createdAt: -1 },
    }

    const products = await Product.find(query)
      .sort(sortMap[sort] || sortMap.popular)
      .limit(limit)
      .lean()

    return NextResponse.json({ products, total: products.length })
  } catch {
    // Base indisponible (URI manquante, réseau, auth…) : catalogue de démonstration
    return catalogFallback()
  }
}

export async function POST(req: NextRequest) {
  if (!isAdminFromRequest(req)) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }
  try {
    await connectDB()
    const body = await req.json()

    const product = await Product.create(body)
    return NextResponse.json({ product }, { status: 201 })
  } catch (error: any) {
    const message = String(error?.message || '')
    const dbUnavailable = /MONGODB_URI manquant|ECONN|authentication failed|bad auth/i.test(message)

    if (dbUnavailable) {
      return NextResponse.json({ error: 'Base de données indisponible. Réessayez plus tard.' }, { status: 503 })
    }

    return NextResponse.json({ error: error.message }, { status: 400 })
  }
}
