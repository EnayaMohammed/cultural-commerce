import { useRouter } from 'next/router'
import Layout from '../../components/Layout'
import CategoryCard from '../../components/CategoryCard'

const jewelryProducts = {
  'silver-cross': {
    title: "Silver Cross Necklace",
    description: "Traditional Ethiopian cross necklace in sterling silver, handcrafted by skilled artisans.",
    image: "/images/dress/jewelry.jpg",
    price: "85.00",
    seller: "Lalibela Silver",
    material: "Sterling Silver",
    craftsmanship: "Handmade",
    weight: "25g",
    relatedProducts: [
      {
        title: "Gold Cross Necklace",
        description: "Traditional cross in 24k gold",
        image: "/images/dress/jewelry.jpg",
        price: "200.00",
        seller: "Axum Gold",
        href: "/dress/jewelry"
      },
      {
        title: "Silver Bracelet Set",
        description: "Matching bracelet with cross motifs",
        image: "/images/dress/jewelry.jpg",
        price: "65.00",
        seller: "Traditional Silversmiths",
        href: "/dress/jewelry"
      }
    ]
  }
}

export default function Jewelry() {
  const router = useRouter()
  const { id } = router.query
  const product = jewelryProducts[id] || jewelryProducts['silver-cross']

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
                <h4 className="font-semibold text-gray-800 dark:text-white mb-1">Weight</h4>
                <p className="text-gray-600 dark:text-gray-300">{product.weight}</p>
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
                Cultural Significance
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Ethiopian crosses are not just religious symbols but also represent ancient artistic 
                traditions. Each cross has unique geometric patterns that have been passed down through 
                generations of Ethiopian artisans.
              </p>
            </div>
          </div>
        </div>

        {product.relatedProducts && (
          <div className="mt-16">
            <h2 className="text-3xl font-playfair font-bold text-gray-800 dark:text-white mb-8">
              More Traditional Jewelry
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