import Layout from '../components/Layout'
import Hero from '../components/Hero'
import CategoryCard from '../components/CategoryCard'

const featuredCategories = [
  {
    title: "Ethiopian Coffee Beans",
    description: "Fresh from the highlands of Yirgacheffe. Experience the birthplace of coffee with our premium selection.",
    image: "/images/coffee/coffee1.jpg",
    href: "/coffee/yirgacheffe",
    price: "12.99",
    seller: "Kaldi's Heritage Farm",
    featured: true
  },
  {
    title: "Traditional Netela",
    description: "Handwoven cotton dress featuring intricate patterns passed down through generations.",
    image: "/images/dress/dress1.jpg",
    href: "/dress/traditional",
    price: "45.00",
    seller: "Addis Weavers Collective"
  },
  {
    title: "Wooden Cross Sculpture",
    description: "Hand-carved religious artifact from the ancient city of Lalibela. Each piece tells a story.",
    image: "/images/sculpture/sculpture1.jpg",
    href: "/sculpture/wooden",
    price: "85.00",
    seller: "Lalibela Artisans Guild"
  },
  {
    title: "Traditional Coffee Ceremony",
    description: "Immerse yourself in authentic Ethiopian cafe experience with traditional foods and music.",
    image: "/images/cafe/cafe1.jpg",
    href: "/cafe/traditional",
    seller: "Habesha Cultural Cafe",
    wide: true
  },
  {
    title: "Coffee Farm Investment",
    description: "Prime agricultural land in Ethiopia's most fertile regions. Sustainable and profitable opportunities.",
    image: "/images/investment/invest1.jpg",
    href: "/investment/agriculture",
    wide: true
  }
]

export default function Home() {
  return (
    <Layout>
      <Hero />
      
      {/* Featured Categories Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-playfair font-bold text-gray-800 dark:text-white mb-4 transition-colors duration-300">
            Discover Our <span className="text-primary dark:text-primary-dark">Heritage</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-200 max-w-2xl mx-auto leading-relaxed transition-colors duration-300">
            Explore authentic Ethiopian products that carry centuries of tradition, 
            craftsmanship, and cultural significance.
          </p>
        </div>

        {/* Grid Layout - First 3 cards in normal grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {featuredCategories.slice(0, 3).map((category, index) => (
            <CategoryCard 
              key={index} 
              {...category}
              className="animate-fade-in-up"
              style={{animationDelay: `${index * 0.1}s`}}
            />
          ))}
        </div>

        {/* Special Layout for Last 2 Cards - Side by Side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {featuredCategories.slice(3).map((category, index) => (
            <div key={index + 3} className="animate-fade-in-up" style={{animationDelay: `${(index + 3) * 0.1}s`}}>
              <CategoryCard 
                {...category}
                className="h-full"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Cultural Story Section - Enhanced for dark mode */}
      <section className="bg-gradient-to-r from-primary to-secondary dark:from-primary-dark dark:to-secondary-dark text-white py-20 transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h3 className="text-3xl font-playfair font-bold mb-6 dark:text-white">
            Preserving Ethiopian Heritage
          </h3>
          <p className="text-lg leading-relaxed mb-8 dark:text-gray-100">
            Every purchase supports local artisans and helps preserve ancient crafting techniques 
            that have been passed down through generations. Join us in celebrating and sustaining 
            Ethiopia's rich cultural legacy.
          </p>
          <button className="bg-white text-primary dark:text-primary-dark px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
            Our Story
          </button>
        </div>
      </section>

      {/* New Features Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-playfair font-bold text-gray-800 dark:text-white mb-4">
            Why Choose Ethiopian Heritage?
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-card dark:bg-card-dark rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🌱</span>
            </div>
            <h3 className="text-xl font-playfair font-semibold text-gray-800 dark:text-white mb-3">
              Authentic Products
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Directly sourced from local artisans and communities across Ethiopia.
            </p>
          </div>
          
          <div className="text-center p-6 bg-card dark:bg-card-dark rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">💝</span>
            </div>
            <h3 className="text-xl font-playfair font-semibold text-gray-800 dark:text-white mb-3">
              Support Communities
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Your purchase directly supports Ethiopian artisans and their families.
            </p>
          </div>
          
          <div className="text-center p-6 bg-card dark:bg-card-dark rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🌍</span>
            </div>
            <h3 className="text-xl font-playfair font-semibold text-gray-800 dark:text-white mb-3">
              Cultural Preservation
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Helping preserve ancient traditions and craftsmanship for future generations.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  )
}