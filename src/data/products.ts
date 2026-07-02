/**
 * Catalogue de démonstration SKEU
 * ------------------------------------------------------------------
 * Ces produits sont servis automatiquement lorsque la base de données
 * n'est pas encore configurée (MONGODB_URI absent ou base vide).
 * Dès que le backend est validé, il suffit de lancer `node scripts/seed.js`
 * pour importer ce même catalogue dans MongoDB — l'API bascule alors
 * d'elle-même sur la base de données.
 */

export interface CatalogProduct {
  _id:         string
  name:        string
  description: string
  price:       number
  images:      string[]
  category:    string
  stock:       number
  badge?:      string
  discount?:   number
  rating?:     number
  featured?:   boolean
  active:      boolean
}

const img = (id: string, w = 800) =>
  `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`

export const catalogProducts: CatalogProduct[] = [
  {
    _id: 'skeu-01',
    name: 'Sérum Éclat Vitamine C',
    description:
      "Notre sérum phare enrichi en vitamine C stabilisée et acide hyaluronique pour un teint lumineux et unifié. Sa formule légère pénètre rapidement sans effet gras et convient à tous les types de peau.",
    price: 12500, category: 'Visage', stock: 50,
    images: [img('photo-1617897903246-719242758050'), img('photo-1620916566398-39f1143ab7be')],
    badge: 'Best Seller', rating: 5, featured: true, active: true,
  },
  {
    _id: 'skeu-02',
    name: 'Crème Hydra Glow 24h',
    description:
      "Crème hydratante intensive 24h aux extraits de grenade et beurre de karité du Cameroun. Elle repulpe la peau, lisse le grain et laisse un fini naturellement glowy. Peaux normales à mixtes.",
    price: 9800, category: 'Visage', stock: 35,
    images: [img('photo-1556228578-8c89e6adf883')],
    badge: 'New', rating: 5, featured: true, active: true,
  },
  {
    _id: 'skeu-03',
    name: "Masque Purifiant à l'Argile",
    description:
      "Masque à l'argile blanche et charbon actif pour purifier et resserrer les pores en profondeur. Utilisé 1 à 2 fois par semaine, il affine visiblement le grain de peau.",
    price: 6500, category: 'Visage', stock: 60,
    images: [img('photo-1570172619644-dfd03ed5d881')],
    badge: 'New', rating: 4, active: true,
  },
  {
    _id: 'skeu-04',
    name: 'Baume Lèvres Nourrissant',
    description:
      "Baume lèvres à l'huile de jojoba et beurre de cacao. Il répare, protège et laisse une teinte rosée naturelle. Le compagnon idéal au quotidien.",
    price: 4500, category: 'Lèvres', stock: 80,
    images: [img('photo-1625093742435-6fa192b6fb10')],
    badge: '50% OFF', discount: 50, rating: 4, active: true,
  },
  {
    _id: 'skeu-05',
    name: 'Rouge à Lèvres Velours',
    description:
      "Rouge à lèvres crémeux au fini velours, enrichi en vitamine E. Couleur intense en un seul passage, confort longue durée sans dessécher les lèvres.",
    price: 7000, category: 'Lèvres', stock: 45,
    images: [img('photo-1571875257727-256c39da42af')],
    rating: 5, featured: true, active: true,
  },
  {
    _id: 'skeu-06',
    name: 'Palette Regard Nude',
    description:
      "Palette de 9 fards à paupières aux tons nude et cuivrés, pensée pour sublimer toutes les carnations. Textures mates et irisées hautement pigmentées.",
    price: 13500, category: 'Yeux', stock: 30,
    images: [img('photo-1596462502278-27bfdc403348')],
    badge: 'New', rating: 5, featured: true, active: true,
  },
  {
    _id: 'skeu-07',
    name: 'Huile Corps Lumineuse',
    description:
      "Huile sèche multi-usages pour un corps lumineux et satiné. S'applique sur peau humide ou sèche, notes fleuries et vanillées. Absorption immédiate, zéro effet collant.",
    price: 11000, category: 'Corps', stock: 25,
    images: [img('photo-1556760544-74068565f05c')],
    rating: 5, featured: true, active: true,
  },
  {
    _id: 'skeu-08',
    name: 'Beurre Corporel au Karité',
    description:
      "Beurre corporel fondant au karité pur du Cameroun et à l'huile de coco. Nourrit intensément les peaux sèches et laisse un voile délicatement parfumé.",
    price: 8500, category: 'Corps', stock: 40,
    images: [img('photo-1556228720-195a672e8a03')],
    badge: 'Best Seller', rating: 5, active: true,
  },
  {
    _id: 'skeu-09',
    name: 'Sérum Capillaire Réparateur',
    description:
      "Sérum sans rinçage aux protéines de soie et kératine végétale. Discipline, fait briller et protège les longueurs de la casse. Convient aux cheveux naturels et défrisés.",
    price: 8900, category: 'Cheveux', stock: 45,
    images: [img('photo-1519699047748-de8e457a634e')],
    rating: 4, active: true,
  },
  {
    _id: 'skeu-10',
    name: 'Masque Cheveux Hydratation Intense',
    description:
      "Masque capillaire à l'avocat et à l'huile de ricin pour nourrir en profondeur les cheveux secs, bouclés, crépus ou abîmés. Démêlage facile, boucles définies.",
    price: 9500, category: 'Cheveux', stock: 35,
    images: [img('photo-1608248543803-ba4f8c70ae0b')],
    badge: 'New', rating: 5, featured: true, active: true,
  },
  {
    _id: 'skeu-11',
    name: 'Eau de Parfum Fleur de Frangipane',
    description:
      "Eau de parfum aux notes de frangipane, jasmin et musc blanc. Un sillage solaire et élégant qui vous accompagne du matin au soir. Flacon 50 ml.",
    price: 15000, category: 'Parfums', stock: 20,
    images: [img('photo-1615634260167-c8cdede054de')],
    badge: 'Best Seller', rating: 5, featured: true, active: true,
  },
  {
    _id: 'skeu-12',
    name: 'Brume Corps Vanille Douce',
    description:
      "Brume parfumée légère aux notes de vanille, fleur d'oranger et bois de santal. À vaporiser sur la peau ou les cheveux pour une touche gourmande. 100 ml.",
    price: 10500, category: 'Parfums', stock: 30,
    images: [img('photo-1547887537-6158d64c35b3')],
    rating: 4, active: true,
  },
  {
    _id: 'skeu-13',
    name: 'Gel Solaire Invisible SPF 30',
    description:
      "Protection solaire légère et non grasse pour le visage, sans traces blanches. Convient aux peaux sensibles et aux carnations foncées. Résiste à l'eau.",
    price: 7200, category: 'Solaire', stock: 40,
    images: [img('photo-1576426863848-c21f53c60b19')],
    badge: 'Best Seller', rating: 5, featured: true, active: true,
  },
  {
    _id: 'skeu-14',
    name: 'Savon Bio au Curcuma',
    description:
      "Savon artisanal saponifié à froid au curcuma et miel. Il illumine le teint, apaise les imperfections et respecte le film hydrolipidique de la peau.",
    price: 3500, category: 'Bio', stock: 100,
    images: [img('photo-1600857544200-b2f666a9a2ec')],
    rating: 4, active: true,
  },
  {
    _id: 'skeu-15',
    name: 'Gommage Corps Sucre & Coco',
    description:
      "Gommage corporel au sucre de canne et huile de coco bio. Exfolie en douceur, élimine les cellules mortes et laisse la peau soyeuse et délicatement parfumée.",
    price: 6800, category: 'Bio', stock: 55,
    images: [img('photo-1526947425960-945c6e72858f')],
    badge: 'Promo', discount: 20, rating: 4, active: true,
  },
  {
    _id: 'skeu-16',
    name: 'Huile Visage Rose Musquée Bio',
    description:
      "Huile visage 100% pure et bio, pressée à froid. Riche en oméga 3 et 6, elle régénère, atténue les taches et redonne de l'élasticité à la peau.",
    price: 9900, category: 'Bio', stock: 30,
    images: [img('photo-1608571423902-eed4a5ad8108')],
    rating: 5, active: true,
  },
]

/** Supprime les accents pour des comparaisons tolérantes (levres ≈ Lèvres) */
const normalize = (value: string) =>
  value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

export interface CatalogFilters {
  category?: string | null
  badge?:    string | null
  featured?: boolean
  search?:   string | null
  sort?:     string | null
  limit?:    number
}

export function filterCatalog({ category, badge, featured, search, sort, limit = 20 }: CatalogFilters) {
  let items = catalogProducts.filter((p) => p.active)

  if (category) items = items.filter((p) => normalize(p.category).includes(normalize(category)))
  if (badge)    items = items.filter((p) => p.badge && normalize(p.badge).includes(normalize(badge)))
  if (featured) items = items.filter((p) => p.featured)
  if (search) {
    const q = normalize(search)
    items = items.filter((p) =>
      normalize(`${p.name} ${p.description} ${p.category}`).includes(q)
    )
  }

  const sorted = [...items]
  switch (sort) {
    case 'price_asc':  sorted.sort((a, b) => a.price - b.price); break
    case 'price_desc': sorted.sort((a, b) => b.price - a.price); break
    case 'newest':     sorted.reverse(); break
    default:           sorted.sort((a, b) => Number(b.featured || false) - Number(a.featured || false))
  }

  return sorted.slice(0, limit)
}

export function getCatalogProduct(id: string) {
  return catalogProducts.find((p) => p._id === id) || null
}
