import Layout from '../../components/Layout'
import CategoryCard from '../../components/CategoryCard'

const dressCategories = [
  {
    title: "Traditional Dress",
    description: "Various styles of Habesha Kemis with intricate embroidery",
    image: "/images/dress/dress1.jpg",
    href: "/dress/traditional",
    price: "45.00 - 120.00",
    seller: "Addis Weavers Collective"
  },
  {
    title: "Netela",
    description: "Handwoven cotton shawls with traditional border patterns",
    image: "/images/dress/netela.jpg",
    href: "/dress/netela",
    price: "25.00 - 45.00",
    seller: "Traditional Textiles"
  },
  {
    title: "Jewelry",
    description: "Traditional silver and gold jewelry with cultural significance",
    image: "/images/dress/jewelry.jpg",
    href: "/dress/jewelry",
    price: "85.00 - 200.00",
    seller: "Axum Jewelers"
  }
]

export default function Dress() {
  return (
    <Layout>
      {/* Header Section */}
      <div className="relative bg-gradient-to-r from-primary to-secondary text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-5xl font-playfair font-bold mb-4">
            Traditional Clothing
          </h1>
          <p className="text-xl max-w-2xl mx-auto opacity-90">
            Discover authentic Ethiopian traditional clothing and accessories 
            that showcase our rich cultural heritage.
          </p>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {dressCategories.map((category, index) => (
            <CategoryCard 
              key={index} 
              {...category}
              className="animate-fade-in-up"
              style={{animationDelay: `${index * 0.1}s`}}
            />
          ))}
        </div>

        {/* Cultural Context */}
        <div className="mt-16 bg-gradient-to-r from-accent to-cream rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-playfair font-bold text-primary mb-4">
            Ethiopian Traditional Attire
          </h3>
          <p className="text-gray-700 leading-relaxed max-w-3xl mx-auto">
            Ethiopian traditional clothing is characterized by its bright white color and intricate embroidery. 
            The 'Habesha Kemis' is the traditional attire for women, while men wear the 'Kuta'. 
            Each piece tells a story of our heritage and craftsmanship passed down through generations.
          </p>
        </div>
      </div>
    </Layout>
  )
}