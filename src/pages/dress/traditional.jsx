import { useRouter } from 'next/router'
import Layout from '../../components/Layout'
import CategoryCard from '../../components/CategoryCard'

const traditionalDresses = {
  'habesha-kemis': {
    title: "White Habesha Kemis",
    description: "Classic white dress with intricate hand-stitched embroidery, perfect for traditional ceremonies and special occasions.",
    image: "/images/dress/dress1.jpg",
    price: "65.00",
    seller: "Addis Fashion House",
    material: "100% Ethiopian Cotton",
    embroidery: "Hand-stitched",
    size: "One Size Fits Most",
    relatedProducts: [
      {
        title: "Embroidered Kemis",
        description: "White dress with colorful embroidery patterns",
        image: "/images/dress/dress1.jpg",
        price: "75.00",
        seller: "Sheba Designs",
        href: "/dress/traditional"
      },
      {
        title: "Modern Kemis",
        description: "Contemporary design with traditional elements",
        image: "/images/dress/dress1.jpg",
        price: "85.00",
        seller: "Ethio Modern",
        href: "/dress/traditional"
      }
    ]
  },
  'wedding-dress': {
    title: "Wedding Kemis",
    description: "Elegant dress for special occasions with gold embroidery and luxurious fabric.",
    image: "/images/dress/dress1.jpg",
    price: "120.00",
    seller: "Royal Attire",
    material: "Premium Cotton & Silk Blend",
    embroidery: "Gold Thread",
    size: "Custom Sizes Available",
    relatedProducts: [
      {
        title: "Bridal Accessories",
        description: "Complete your wedding look with traditional accessories",
        image: "/images/dress/dress1.jpg",
        price: "45.00",
        seller: "Royal Attire",
        href: "/dress/traditional"
      }
    ]
  }
}

export default function TraditionalDress() {
  const router = useRouter()
  const { id } = router.query
  const product = traditionalDresses[id] || traditionalDresses['habesha-kemis']

  return (
    <Layout>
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
                <h4 className="font-semibold text-gray-800 dark:text-white mb-1">Material</h4>
                <p className="text-gray-600 dark:text-gray-300">{product.material}</p>
              </div>
              <div className="bg-card dark:bg-card-dark p-4 rounded-xl">
                <h4 className="font-semibold text-gray-800 dark:text-white mb-1">Embroidery</h4>
                <p className="text-gray-600 dark:text-gray-300">{product.embroidery}</p>
              </div>
              <div className="bg-card dark:bg-card-dark p-4 rounded-xl">
                <h4 className="font-semibold text-gray-800 dark:text-white mb-1">Size</h4>
                <p className="text-gray-600 dark:text-gray-300">{product.size}</p>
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

            {/* Cultural Context */}
            <div className="bg-gradient-to-r from-accent/10 to-primary/10 rounded-2xl p-6 mt-6">
              <h3 className="text-xl font-playfair font-semibold text-gray-800 dark:text-white mb-3">
                Cultural Significance
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                The Habesha Kemis is more than just clothing - it's a symbol of Ethiopian identity and heritage. 
                Each stitch tells a story of tradition, and every pattern reflects our rich cultural history.
              </p>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {product.relatedProducts && product.relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-3xl font-playfair font-bold text-gray-800 dark:text-white mb-8">
              Related Traditional Dresses
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {product.relatedProducts.map((relatedProduct, index) => (
                <CategoryCard
                  key={index}
                  {...relatedProduct}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}