import { useRouter } from 'next/router'
import Layout from '../../components/Layout'
import CategoryCard from '../../components/CategoryCard'

const investmentProducts = {
  'coffee-farm': {
    title: "Coffee Farm Investment",
    description: "Prime agricultural land in Ethiopia's most fertile regions suitable for coffee cultivation and sustainable farming.",
    image: "/images/investment/agriculture.jpg",
    price: "Starting from $50,000",
    seller: "Ethiopian Agricultural Development Agency",
    location: "Southern Highlands",
    size: "5-50 Hectares",
    potential: "High Yield Coffee Production",
    relatedProducts: [
      {
        title: "Teff Farm Investment",
        description: "Land suitable for teff cultivation, Ethiopia's staple grain",
        image: "/images/investment/agriculture.jpg",
        price: "Starting from $30,000",
        seller: "Agricultural Development Board",
        href: "/investment/agriculture"
      },
      {
        title: "Spice Farm Opportunity",
        description: "Land for cultivating Ethiopian spices and herbs",
        image: "/images/investment/agriculture.jpg",
        price: "Starting from $25,000",
        seller: "Spice Producers Cooperative",
        href: "/investment/agriculture"
      }
    ]
  }
}

export default function AgricultureInvestment() {
  const router = useRouter()
  const { id } = router.query
  const product = investmentProducts[id] || investmentProducts['coffee-farm']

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
              <div className="price-tag inline-block text-lg">{product.price}</div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card dark:bg-card-dark p-4 rounded-xl">
                <h4 className="font-semibold text-gray-800 dark:text-white mb-1">Location</h4>
                <p className="text-gray-600 dark:text-gray-300">{product.location}</p>
              </div>
              <div className="bg-card dark:bg-card-dark p-4 rounded-xl">
                <h4 className="font-semibold text-gray-800 dark:text-white mb-1">Size Available</h4>
                <p className="text-gray-600 dark:text-gray-300">{product.size}</p>
              </div>
              <div className="bg-card dark:bg-card-dark p-4 rounded-xl">
                <h4 className="font-semibold text-gray-800 dark:text-white mb-1">Potential</h4>
                <p className="text-gray-600 dark:text-gray-300">{product.potential}</p>
              </div>
              <div className="bg-card dark:bg-card-dark p-4 rounded-xl">
                <h4 className="font-semibold text-gray-800 dark:text-white mb-1">Contact</h4>
                <p className="text-gray-600 dark:text-gray-300">{product.seller}</p>
              </div>
            </div>

            <div className="flex space-x-4">
              <button className="btn-primary flex-1">Request Information</button>
              <button className="btn-secondary flex-1">Schedule Visit</button>
            </div>

            <div className="bg-gradient-to-r from-accent/10 to-primary/10 rounded-2xl p-6">
              <h3 className="text-xl font-playfair font-semibold text-gray-800 dark:text-white mb-3">
                Investment Highlights
              </h3>
              <ul className="text-gray-600 dark:text-gray-300 space-y-2">
                <li>• Ethiopia is the birthplace of coffee with ideal growing conditions</li>
                <li>• Growing global demand for specialty Ethiopian coffee</li>
                <li>• Government incentives for agricultural investments</li>
                <li>• Sustainable and organic farming opportunities</li>
                <li>• Access to international coffee markets</li>
                <li>• Technical support and training available</li>
              </ul>
            </div>

            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-2xl p-6">
              <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">Investment Note</h4>
              <p className="text-yellow-700 dark:text-yellow-300 text-sm">
                All investment opportunities are subject to Ethiopian investment laws and regulations. 
                Proper due diligence and consultation with local authorities is recommended before proceeding.
              </p>
            </div>
          </div>
        </div>

        {product.relatedProducts && (
          <div className="mt-16">
            <h2 className="text-3xl font-playfair font-bold text-gray-800 dark:text-white mb-8">
              More Agricultural Opportunities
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