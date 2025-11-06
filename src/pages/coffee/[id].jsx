import { useRouter } from 'next/router'
import Layout from '../../components/Layout'
import CategoryCard from '../../components/CategoryCard'

// Mock data for coffee products
const coffeeProducts = {
  'yirgacheffe': {
    title: "Yirgacheffe Coffee Beans",
    description: "Premium Arabica beans from the highlands of Yirgacheffe with floral and citrus notes.",
    image: "/images/coffee/coffee1.jpg",
    price: "15.99",
    seller: "Yirgacheffe Farmers Union",
    region: "Southern Ethiopia",
    altitude: "1800-2200m",
    flavor: "Floral, Citrus, Bergamot",
    relatedProducts: [
      {
        title: "Yirgacheffe Grade 1",
        description: "Highest grade with intense floral aroma",
        image: "/images/coffee/coffee1.jpg",
        price: "18.99",
        seller: "Yirgacheffe Premium"
      },
      {
        title: "Yirgacheffe Washed",
        description: "Washed process for clean, bright flavors",
        image: "/images/coffee/coffee1.jpg",
        price: "16.99",
        seller: "Yirgacheffe Coop"
      }
    ]
  },
  'sidamo': {
    title: "Sidamo Coffee Beans",
    description: "Rich and wine-like flavor with berry undertones from the Sidamo region.",
    image: "/images/coffee/coffee1.jpg",
    price: "14.99",
    seller: "Sidamo Cooperative",
    region: "Sidamo Region",
    altitude: "1500-2200m",
    flavor: "Berry, Wine, Chocolate",
    relatedProducts: [
      {
        title: "Sidamo Natural",
        description: "Sun-dried for fruity complexity",
        image: "/images/coffee/coffee1.jpg",
        price: "15.99",
        seller: "Sidamo Farmers"
      }
    ]
  }
}

export default function CoffeeProduct() {
  const router = useRouter()
  const { id } = router.query
  const product = coffeeProducts[id]

  if (!product) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <h1 className="text-4xl font-playfair font-bold text-gray-800 dark:text-white mb-4">
            Product Not Found
          </h1>
          <p className="text-gray-600 dark:text-gray-300">The coffee product you're looking for doesn't exist.</p>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      {/* Product Header */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="relative h-96 lg:h-full rounded-2xl overflow-hidden">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-playfair font-bold text-gray-800 dark:text-white mb-2">
                {product.title}
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-4">
                {product.description}
              </p>
              <div className="price-tag inline-block text-lg">
                ${product.price}
              </div>
            </div>

            {/* Product Specs */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card dark:bg-card-dark p-4 rounded-xl">
                <h4 className="font-semibold text-gray-800 dark:text-white mb-1">Region</h4>
                <p className="text-gray-600 dark:text-gray-300">{product.region}</p>
              </div>
              <div className="bg-card dark:bg-card-dark p-4 rounded-xl">
                <h4 className="font-semibold text-gray-800 dark:text-white mb-1">Altitude</h4>
                <p className="text-gray-600 dark:text-gray-300">{product.altitude}</p>
              </div>
              <div className="bg-card dark:bg-card-dark p-4 rounded-xl">
                <h4 className="font-semibold text-gray-800 dark:text-white mb-1">Flavor Profile</h4>
                <p className="text-gray-600 dark:text-gray-300">{product.flavor}</p>
              </div>
              <div className="bg-card dark:bg-card-dark p-4 rounded-xl">
                <h4 className="font-semibold text-gray-800 dark:text-white mb-1">Seller</h4>
                <p className="text-gray-600 dark:text-gray-300">{product.seller}</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4">
              <button className="btn-primary flex-1">
                Add to Cart
              </button>
              <button className="btn-secondary flex-1">
                Contact Seller
              </button>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {product.relatedProducts && product.relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-3xl font-playfair font-bold text-gray-800 dark:text-white mb-8">
              Related Products
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {product.relatedProducts.map((relatedProduct, index) => (
                <CategoryCard
                  key={index}
                  {...relatedProduct}
                  href={`/coffee/${id}`} // You can create unique IDs for each related product
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}