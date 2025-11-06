import { useRouter } from 'next/router'
import Layout from '../../components/Layout'
import CategoryCard from '../../components/CategoryCard'

const sheklaProducts = {
  'traditional-shekla': {
    title: "Traditional Shekla",
    description: "Classic clay pot for traditional Ethiopian cooking and serving, handcrafted using ancient techniques.",
    image: "/images/sculpture/shekla.jpg",
    price: "35.00",
    seller: "Pottery Masters",
    material: "Natural Clay",
    usage: "Cooking & Serving",
    capacity: "3 Liters",
    relatedProducts: [
      {
        title: "Decorative Pot",
        description: "Ornamental clay pot with traditional patterns",
        image: "/images/sculpture/shekla.jpg",
        price: "55.00",
        seller: "Clay Artists",
        href: "/sculpture/shekla"
      },
      {
        title: "Cooking Shekla Set",
        description: "Complete set for traditional Ethiopian cooking",
        image: "/images/sculpture/shekla.jpg",
        price: "75.00",
        seller: "Traditional Cookware",
        href: "/sculpture/shekla"
      }
    ]
  }
}

export default function Shekla() {
  const router = useRouter()
  const { id } = router.query
  const product = sheklaProducts[id] || sheklaProducts['traditional-shekla']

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
                <h4 className="font-semibold text-gray-800 dark:text-white mb-1">Usage</h4>
                <p className="text-gray-600 dark:text-gray-300">{product.usage}</p>
              </div>
              <div className="bg-card dark:bg-card-dark p-4 rounded-xl">
                <h4 className="font-semibold text-gray-800 dark:text-white mb-1">Capacity</h4>
                <p className="text-gray-600 dark:text-gray-300">{product.capacity}</p>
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
                Traditional Cooking
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                The Shekla is an essential part of Ethiopian culinary tradition. Used for cooking 
                traditional dishes like Wat (stew), it helps distribute heat evenly and enhances 
                the flavors of Ethiopian spices and ingredients.
              </p>
            </div>
          </div>
        </div>

        {product.relatedProducts && (
          <div className="mt-16">
            <h2 className="text-3xl font-playfair font-bold text-gray-800 dark:text-white mb-8">
              More Traditional Pottery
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