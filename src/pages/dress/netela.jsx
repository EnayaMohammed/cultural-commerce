import { useRouter } from 'next/router'
import Layout from '../../components/Layout'
import CategoryCard from '../../components/CategoryCard'

const netelaProducts = {
  'cotton-netela': {
    title: "Cotton Netela",
    description: "Traditional handwoven cotton shawl with white and colored borders, essential for Ethiopian traditional attire.",
    image: "/images/dress/netela.jpg",
    price: "25.00",
    seller: "Weavers Guild",
    material: "100% Handwoven Cotton",
    size: "90cm x 180cm",
    border: "Traditional Colored Patterns",
    relatedProducts: [
      {
        title: "Silk Netela",
        description: "Premium silk netela with intricate border patterns",
        image: "/images/dress/netela.jpg",
        price: "45.00",
        seller: "Luxury Textiles",
        href: "/dress/netela"
      },
      {
        title: "Embroidered Netela",
        description: "Netela with detailed hand embroidery along the borders",
        image: "/images/dress/netela.jpg",
        price: "35.00",
        seller: "Artisan Collective",
        href: "/dress/netela"
      }
    ]
  }
}

export default function Netela() {
  const router = useRouter()
  const { id } = router.query
  const product = netelaProducts[id] || netelaProducts['cotton-netela']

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
                <h4 className="font-semibold text-gray-800 dark:text-white mb-1">Size</h4>
                <p className="text-gray-600 dark:text-gray-300">{product.size}</p>
              </div>
              <div className="bg-card dark:bg-card-dark p-4 rounded-xl">
                <h4 className="font-semibold text-gray-800 dark:text-white mb-1">Border</h4>
                <p className="text-gray-600 dark:text-gray-300">{product.border}</p>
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
                About Netela
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                The Netela is a traditional Ethiopian shawl worn by women. It's typically made of cotton 
                and features colorful borders. The way it's worn can indicate different occasions and 
                social status, making it an important part of Ethiopian cultural expression.
              </p>
            </div>
          </div>
        </div>

        {product.relatedProducts && (
          <div className="mt-16">
            <h2 className="text-3xl font-playfair font-bold text-gray-800 dark:text-white mb-8">
              More Netela Styles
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