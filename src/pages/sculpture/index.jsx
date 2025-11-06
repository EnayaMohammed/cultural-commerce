import Layout from '../../components/Layout'
import CategoryCard from '../../components/CategoryCard'

const sculptureCategories = [
  {
    title: "Wooden Sculptures",
    description: "Hand-carved wooden artifacts",
    image: "/images/sculpture/potery.jpg",
    href: "/sculpture/wooden"
  },
  {
    title: "Shekla Pottery",
    description: "Traditional clay pottery",
    image: "/images/sculpture/wooden.jpg",
    href: "/sculpture/shekla"
  }
]

export default function Sculpture() {
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-center mb-8">Traditional Sculptures</h1>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Authentic Ethiopian sculptures and pottery handcrafted by skilled artisans.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {sculptureCategories.map((category, index) => (
            <CategoryCard key={index} {...category} />
          ))}
        </div>
      </div>
    </Layout>
  )
}