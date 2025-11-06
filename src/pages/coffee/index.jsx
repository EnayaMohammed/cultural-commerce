import Layout from '../../components/Layout'
import CategoryCard from '../../components/CategoryCard'

const coffeeTypes = [
  {
    title: "Yirgacheffe Beans",
    description: "Floral and citrus notes with a delicate body. Grown in the high altitudes of Southern Ethiopia.",
    image: "/images/coffee/coffee1.jpg",
    href: "/coffee/yirgacheffe",
    price: "15.99",
    seller: "Yirgacheffe Farmers Union",
    featured: true
  },
  {
    title: "Sidamo Beans",
    description: "Rich and wine-like flavor with berry undertones. Medium body with bright acidity.",
    image: "/images/coffee/bean.jpg",
    href: "/coffee/sidamo",
    price: "14.99",
    seller: "Sidamo Cooperative"
  },
  // Add more coffee types as needed
]

// Add this component - you were missing the actual React component
export default function CoffeePage() {
  return (
    <Layout>
      <div className="min-h-screen bg-background py-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Authentic Ethiopian Coffee
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Discover the rich flavors and traditions of Ethiopian coffee, 
            sourced directly from local farmers and cooperatives.
          </p>
        </div>

        {/* Coffee Products Grid */}
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coffeeTypes.map((coffee, index) => (
              <CategoryCard
                key={coffee.title}
                title={coffee.title}
                description={coffee.description}
                image={coffee.image}
                href={coffee.href}
                price={coffee.price}
                seller={coffee.seller}
                featured={coffee.featured}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              />
            ))}
          </div>
        </div>

        {/* Additional Info Section */}
        <div className="container mx-auto px-4 mt-16">
          <div className="bg-card rounded-2xl p-8 shadow-lg glass">
            <h2 className="text-2xl font-bold text-primary mb-4">
              About Ethiopian Coffee
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Ethiopia is the birthplace of coffee, with a rich history dating back centuries. 
              Our coffee beans are ethically sourced from smallholder farmers, ensuring fair 
              trade practices and supporting local communities.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  )
}