import { useRouter } from 'next/router'
import Layout from '../../components/Layout'
import CategoryCard from '../../components/CategoryCard'

const woodenProducts = {
  'wooden-cross': {
    title: "Wooden Cross",
    description: "Hand-carved religious cross with traditional motifs from the ancient city of Lalibela.",
    image: "/images/sculpture/wooden.jpg",
    price: "45.00",
    seller: "Lalibela Crafts",
    material: "Ethiopian Olive Wood",
    craftsmanship: "Hand-carved",
    dimensions: "15cm x 8cm",
    relatedProducts: [
      {
        title: "Coffee Ceremony Set",
        description: "Complete traditional coffee set with jebena and cups",
        image: "/images/sculpture/wooden.jpg",
        price: "120.00",
        seller: "Traditional Artisans",
        href: "/sculpture/wooden"
      },
      {
        title: "Animal Sculptures",
        description: "Hand-carved animal figures from Ethiopian wildlife",
        image: "/images/sculpture/wooden.jpg",
        price: "35.00",
        seller: "Wildlife Artisans",
        href: "/sculpture/wooden"
      }
    ]
  }
}

export default function WoodenSculpture() {
  const router = useRouter()
  const { id } = router.query
  const product = woodenProducts[id] || woodenProducts['wooden-cross']

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="relative h-96 lg:h-full rounded-2xl overflow-hidden">
            <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
          </div>

          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-playfair font-bold text-gray-800 dark:text-white mb-2">
                {product.title}
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-4">{product.description}</p>
              <div className="price-tag inline-block text-lg">${product.price}</div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card dark:bg-card-dark p-4 rounded-xl">
                <h4 className="font-semibold text-gray-800 dark:text-white mb-1">Material</h4>
                <p className="text-gray-600 dark:text-gray-300">{product.material}</p>
              </div>
              <div className="bg-card dark:bg-card-dark p-4 rounded-xl">
                <h4 className="font-semibold text-gray-800 dark:text-white mb-1">Craftsmanship</h4>
                <p className="text-gray-600 dark:text-gray-300">{product.craftsmanship}</p>
              </div>
              <div className="bg-card dark:bg-card-dark p-4 rounded-xl">
                <h4 className="font-semibold text-gray-800 dark:text-white mb-1">Dimensions</h4>
                <p className="text-gray-600 dark:text-gray-300">{product.dimensions}</p>
              </div>
              <div className="bg-card dark:bg-card-dark p-4 rounded-xl">
                <h4 className="font-semibold text-gray-800 dark:text-white mb-1">Seller</h4>
                <p className="text-gray-600 dark:text-gray-300">{product.seller}</p>
              </div>
            </div>

            <div className="flex space-x-4">
              <button className="btn-primary flex-1">Add to Cart</button>
              <button className="btn-secondary flex-1">Contact Seller</button>
            </div>

            <div className="bg-gradient-to-r from-accent/10 to-primary/10 rounded-2xl p-6">
              <h3 className="text-xl font-playfair font-semibold text-gray-800 dark:text-white mb-3">
                Artistic Heritage
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Ethiopian wooden crosses represent one of the oldest Christian traditions in the world. 
                The intricate carvings often contain symbolic meanings and geometric patterns that have 
                been preserved for centuries by Ethiopian artisans.
              </p>
            </div>
          </div>
        </div>

        {product.relatedProducts && (
          <div className="mt-16">
            <h2 className="text-3xl font-playfair font-bold text-gray-800 dark:text-white mb-8">
              More Wooden Artifacts
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {product.relatedProducts.map((item, index) => (
                <CategoryCard key={index} {...item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}