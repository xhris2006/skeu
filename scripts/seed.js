/**
 * Script de seed – Importe le catalogue SKEU dans MongoDB
 * Usage : node scripts/seed.js
 * (Assurez-vous que MONGODB_URI est défini dans .env.local)
 *
 * NB : ce catalogue est le même que celui servi en mode démonstration
 * par l'API (src/data/products.ts). Une fois la base seedée, l'API
 * bascule automatiquement sur MongoDB.
 */

require('dotenv').config({ path: '.env.local' })
const mongoose = require('mongoose')

const MONGODB_URI = process.env.MONGODB_URI
if (!MONGODB_URI) { console.error('MONGODB_URI manquant'); process.exit(1) }

const ProductSchema = new mongoose.Schema({
  name: String, description: String, price: Number,
  images: [String], category: String, stock: Number,
  badge: String, discount: Number, rating: Number,
  featured: Boolean, active: Boolean,
}, { timestamps: true })

const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema)

const img = (id, w = 800) =>
  `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`

const products = [
  {
    name: 'Sérum Éclat Vitamine C',
    description: 'Notre sérum phare enrichi en vitamine C stabilisée et acide hyaluronique pour un teint lumineux et unifié. Sa formule légère pénètre rapidement sans effet gras et convient à tous les types de peau.',
    price: 12500, category: 'Visage', stock: 50,
    images: [img('photo-1617897903246-719242758050'), img('photo-1620916566398-39f1143ab7be')],
    badge: 'Best Seller', rating: 5, featured: true, active: true,
  },
  {
    name: 'Crème Hydra Glow 24h',
    description: 'Crème hydratante intensive 24h aux extraits de grenade et beurre de karité du Cameroun. Elle repulpe la peau, lisse le grain et laisse un fini naturellement glowy. Peaux normales à mixtes.',
    price: 9800, category: 'Visage', stock: 35,
    images: [img('photo-1556228578-8c89e6adf883')],
    badge: 'New', rating: 5, featured: true, active: true,
  },
  {
    name: "Masque Purifiant à l'Argile",
    description: "Masque à l'argile blanche et charbon actif pour purifier et resserrer les pores en profondeur. Utilisé 1 à 2 fois par semaine, il affine visiblement le grain de peau.",
    price: 6500, category: 'Visage', stock: 60,
    images: [img('photo-1570172619644-dfd03ed5d881')],
    badge: 'New', rating: 4, active: true,
  },
  {
    name: 'Baume Lèvres Nourrissant',
    description: "Baume lèvres à l'huile de jojoba et beurre de cacao. Il répare, protège et laisse une teinte rosée naturelle. Le compagnon idéal au quotidien.",
    price: 4500, category: 'Lèvres', stock: 80,
    images: [img('photo-1625093742435-6fa192b6fb10')],
    badge: '50% OFF', discount: 50, rating: 4, active: true,
  },
  {
    name: 'Rouge à Lèvres Velours',
    description: 'Rouge à lèvres crémeux au fini velours, enrichi en vitamine E. Couleur intense en un seul passage, confort longue durée sans dessécher les lèvres.',
    price: 7000, category: 'Lèvres', stock: 45,
    images: [img('photo-1571875257727-256c39da42af')],
    rating: 5, featured: true, active: true,
  },
  {
    name: 'Palette Regard Nude',
    description: 'Palette de 9 fards à paupières aux tons nude et cuivrés, pensée pour sublimer toutes les carnations. Textures mates et irisées hautement pigmentées.',
    price: 13500, category: 'Yeux', stock: 30,
    images: [img('photo-1596462502278-27bfdc403348')],
    badge: 'New', rating: 5, featured: true, active: true,
  },
  {
    name: 'Huile Corps Lumineuse',
    description: "Huile sèche multi-usages pour un corps lumineux et satiné. S'applique sur peau humide ou sèche, notes fleuries et vanillées. Absorption immédiate, zéro effet collant.",
    price: 11000, category: 'Corps', stock: 25,
    images: [img('photo-1556760544-74068565f05c')],
    rating: 5, featured: true, active: true,
  },
  {
    name: 'Beurre Corporel au Karité',
    description: "Beurre corporel fondant au karité pur du Cameroun et à l'huile de coco. Nourrit intensément les peaux sèches et laisse un voile délicatement parfumé.",
    price: 8500, category: 'Corps', stock: 40,
    images: [img('photo-1556228720-195a672e8a03')],
    badge: 'Best Seller', rating: 5, active: true,
  },
  {
    name: 'Sérum Capillaire Réparateur',
    description: 'Sérum sans rinçage aux protéines de soie et kératine végétale. Discipline, fait briller et protège les longueurs de la casse. Convient aux cheveux naturels et défrisés.',
    price: 8900, category: 'Cheveux', stock: 45,
    images: [img('photo-1519699047748-de8e457a634e')],
    rating: 4, active: true,
  },
  {
    name: 'Masque Cheveux Hydratation Intense',
    description: "Masque capillaire à l'avocat et à l'huile de ricin pour nourrir en profondeur les cheveux secs, bouclés, crépus ou abîmés. Démêlage facile, boucles définies.",
    price: 9500, category: 'Cheveux', stock: 35,
    images: [img('photo-1608248543803-ba4f8c70ae0b')],
    badge: 'New', rating: 5, featured: true, active: true,
  },
  {
    name: 'Eau de Parfum Fleur de Frangipane',
    description: 'Eau de parfum aux notes de frangipane, jasmin et musc blanc. Un sillage solaire et élégant qui vous accompagne du matin au soir. Flacon 50 ml.',
    price: 15000, category: 'Parfums', stock: 20,
    images: [img('photo-1615634260167-c8cdede054de')],
    badge: 'Best Seller', rating: 5, featured: true, active: true,
  },
  {
    name: 'Brume Corps Vanille Douce',
    description: "Brume parfumée légère aux notes de vanille, fleur d'oranger et bois de santal. À vaporiser sur la peau ou les cheveux pour une touche gourmande. 100 ml.",
    price: 10500, category: 'Parfums', stock: 30,
    images: [img('photo-1547887537-6158d64c35b3')],
    rating: 4, active: true,
  },
  {
    name: 'Gel Solaire Invisible SPF 30',
    description: "Protection solaire légère et non grasse pour le visage, sans traces blanches. Convient aux peaux sensibles et aux carnations foncées. Résiste à l'eau.",
    price: 7200, category: 'Solaire', stock: 40,
    images: [img('photo-1576426863848-c21f53c60b19')],
    badge: 'Best Seller', rating: 5, featured: true, active: true,
  },
  {
    name: 'Savon Bio au Curcuma',
    description: 'Savon artisanal saponifié à froid au curcuma et miel. Il illumine le teint, apaise les imperfections et respecte le film hydrolipidique de la peau.',
    price: 3500, category: 'Bio', stock: 100,
    images: [img('photo-1600857544200-b2f666a9a2ec')],
    rating: 4, active: true,
  },
  {
    name: 'Gommage Corps Sucre & Coco',
    description: 'Gommage corporel au sucre de canne et huile de coco bio. Exfolie en douceur, élimine les cellules mortes et laisse la peau soyeuse et délicatement parfumée.',
    price: 6800, category: 'Bio', stock: 55,
    images: [img('photo-1526947425960-945c6e72858f')],
    badge: 'Promo', discount: 20, rating: 4, active: true,
  },
  {
    name: 'Huile Visage Rose Musquée Bio',
    description: "Huile visage 100% pure et bio, pressée à froid. Riche en oméga 3 et 6, elle régénère, atténue les taches et redonne de l'élasticité à la peau.",
    price: 9900, category: 'Bio', stock: 30,
    images: [img('photo-1608571423902-eed4a5ad8108')],
    rating: 5, active: true,
  },
]

async function seed() {
  await mongoose.connect(MONGODB_URI)
  await Product.deleteMany({})
  await Product.insertMany(products)
  console.log(`✅ ${products.length} produits insérés avec succès !`)
  await mongoose.disconnect()
}

seed().catch(console.error)
