import Layout from '../../components/Layout'
import CategoryCard from '../../components/CategoryCard'

const investmentCategories = [
  {
    title: "Cafe Development Areas",
    description: "Prime locations for coffee shops and cultural restaurants in growing urban areas",
    image: "/images/investment/awash.jpg",
    href: "/investment/cafe"
  },
  {
    title: "Mining Opportunities",
    description: "Mineral-rich areas with potential for gold, gemstone, and industrial mineral mining",
    image: "/images/investment/afar.jpg",
    href: "/investment/mining"
  },
  {
    title: "Agricultural Land",
    description: "Fertile areas suitable for coffee, teff, and other high-value crop cultivation",
    image: "/images/investment/agri.jpg",
    href: "/investment/agriculture"
  }
]

export default function Investment() {
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-playfair font-bold text-center mb-8">Investment Opportunities</h1>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Discover lucrative investment opportunities in Ethiopia's growing economy across various sectors.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {investmentCategories.map((category, index) => (
            <CategoryCard key={index} {...category} />
          ))}
        </div>
      </div>
    </Layout>
  )
}