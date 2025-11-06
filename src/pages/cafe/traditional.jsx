import { useRouter } from 'next/router'
import Layout from '../../components/Layout'
import CategoryCard from '../../components/CategoryCard'

const cafeProducts = {
  'coffee-ceremony': {
    title: "Traditional Coffee Ceremony",
    description: "Authentic Ethiopian coffee ceremony experience with traditional snacks, cultural ambiance, and storytelling.",
    image: "/images/cafe/cafe1.jpg",
    price: "15.00",
    seller: "Habesha Cultural Cafe",
    duration: "1-2 hours",
    includes: "Coffee, Snacks, Cultural Experience",
    location: "Addis Ababa Downtown",
    relatedProducts: [
      {
        title: "Cultural Restaurant Experience",
        description: "Traditional foods with live music and dance performances",
        image: "/images/cafe/cafe2.jpg",
        price: "25.00",
        seller: "Bole Area",
        href: "/cafe/traditional"
      },
      {
        title: "Modern Ethiopian Cafe",
        description: "Fusion of traditional and modern cuisine in contemporary setting",
        image: "/images/cafe/cafe1.jpg",
        price: "12.00",
        seller: "Megenagna Square",
        href: "/cafe/traditional"
      }
    ]
  }
}

export default function TraditionalCafe() {
  const router = useRouter()
  const { id } = router.query
  const product = cafeProducts[id] || cafeProducts['coffee-ceremony']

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
              <div className="price-tag inline-block text-lg">${product.price} per person</div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card dark:bg-card-dark p-4 rounded-xl">
                <h4 className="font-semibold text-gray-800 dark:text-white mb-1">Duration</h4>
                <p className="text-gray-600 dark:text-gray-300">{product.duration}</p>
              </div>
              <div className="bg-card dark:bg-card-dark p-4 rounded-xl">
                <h4 className="font-semibold text-gray-800 dark:text-white mb-1">Includes</h4>
                <p className="text-gray-600 dark:text-gray-300">{product.includes}</p>
              </div>
              <div className="bg-card dark:bg-card-dark p-4 rounded-xl">
                <h4 className="font-semibold text-gray-800 dark:text-white mb-1">Location</h4>
                <p className="text-gray-600 dark:text-gray-300">{product.location}</p>
              </div>
              <div className="bg-card dark:bg-card-dark p-4 rounded-xl">
                <h4 className="font-semibold text-gray-800 dark:text-white mb-1">Seller</h4>
                <p className="text-gray-600 dark:text-gray-300">{product.seller}</p>
              </div>
            </div>

            <div className="flex space-x-4">
              <button className="btn-primary flex-1">Book Experience</button>
              <button className="btn-secondary flex-1">Contact Cafe</button>
            </div>

            <div className="bg-gradient-to-r from-accent/10 to-primary/10 rounded-2xl p-6">
              <h3 className="text-xl font-playfair font-semibold text-gray-800 dark:text-white mb-3">
                The Coffee Ceremony Experience
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                The Ethiopian coffee ceremony is a cornerstone of social and cultural life. It involves 
                roasting green coffee beans, grinding them fresh, and brewing in a traditional jebena pot. 
                The ceremony includes three rounds of coffee: Abol, Tona, and Baraka.
              </p>
              <ul className="text-gray-600 dark:text-gray-300 space-y-2">
                <li>• Fresh roasting of green coffee beans</li>
                <li>• Traditional incense (etan) for ambiance</li>
                <li>• Three rounds of coffee service</li>
                <li>• Traditional snacks like popcorn and kolo</li>
                <li>• Cultural storytelling and music</li>
              </ul>
            </div>
          </div>
        </div>

        {product.relatedProducts && (
          <div className="mt-16">
            <h2 className="text-3xl font-playfair font-bold text-gray-800 dark:text-white mb-8">
              More Cultural Experiences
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