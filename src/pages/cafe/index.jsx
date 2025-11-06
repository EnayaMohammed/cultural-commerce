import Layout from '../../components/Layout'
import CategoryCard from '../../components/CategoryCard'

const cafes = [
  {
    title: "Traditional Coffee House",
    description: "Authentic coffee ceremony experience with traditional snacks and cultural ambiance",
    image: "/images/cafe/cafe1.jpg",
    price: "15.00",
    seller: "Addis Ababa Downtown",
    href: "#"
  },
  {
    title: "Cultural Restaurant",
    description: "Traditional foods with live music and dance performances",
    image: "/images/cafe/cafe2.jpg",
    price: "25.00",
    seller: "Bole Area",
    href: "#"
  },
  {
    title: "Modern Ethiopian Cafe",
    description: "Fusion of traditional and modern cuisine in contemporary setting",
    image: "/images/cafe/cafe1.jpg",
    price: "12.00",
    seller: "Megenagna Square",
    href: "#"
  },
  {
    title: "Heritage Coffee Spot",
    description: "Traditional coffee brewing methods with historical storytelling",
    image: "/images/cafe/cafe2.jpg",
    price: "18.00",
    seller: "Historic District",
    href: "#"
  },
  {
    title: "Mountain View Cafe",
    description: "Scenic views with traditional Ethiopian coffee and breakfast",
    image: "/images/cafe/cafe1.jpg",
    price: "20.00",
    seller: "Entoto Hills",
    href: "#"
  },
  {
    title: "Urban Cultural Hub",
    description: "Modern space celebrating Ethiopian coffee culture and art",
    image: "/images/cafe/cafe2.jpg",
    price: "16.00",
    seller: "City Center",
    href: "#"
  }
]

export default function Cafe() {
  return (
    <Layout>
      {/* Header Section */}
      <div className="relative bg-gradient-to-r from-primary to-secondary text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-5xl font-playfair font-bold mb-4">
            Ethiopian Cafes & Restaurants
          </h1>
          <p className="text-xl max-w-2xl mx-auto opacity-90">
            Experience authentic Ethiopian cuisine, traditional coffee ceremonies, 
            and warm hospitality in these cultural establishments.
          </p>
        </div>
      </div>

      {/* Cafes Grid */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cafes.map((cafe, index) => (
            <CategoryCard 
              key={index} 
              {...cafe}
              className="animate-fade-in-up"
              style={{animationDelay: `${index * 0.1}s`}}
            />
          ))}
        </div>

        {/* Cultural Experience Section */}
        <div className="mt-16 bg-gradient-to-r from-accent to-cream rounded-2xl p-8">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl font-playfair font-bold text-primary mb-6">
              The Ethiopian Coffee Ceremony Experience
            </h3>
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div className="text-center">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-xl">☕</span>
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Roasting</h4>
                <p className="text-gray-600 text-sm">Fresh green coffee beans are roasted before your eyes</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-xl">🌿</span>
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Aromas</h4>
                <p className="text-gray-600 text-sm">Incense is burned to enhance the sensory experience</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-xl">💫</span>
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Three Rounds</h4>
                <p className="text-gray-600 text-sm">Coffee is served in three rounds: Abol, Tona, and Baraka</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}