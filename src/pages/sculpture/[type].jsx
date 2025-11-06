import { useRouter } from 'next/router'
import Layout from '../../components/Layout'
import CategoryCard from '../../components/CategoryCard'

const sculptureItems = {
  wooden: [
    { title: "Wooden Cross", price: "45.00", seller: "Lalibela Crafts", image: "/images/wooden1.jpg" },
    { title: "Coffee Ceremony Set", price: "120.00", seller: "Traditional Artisans", image: "/images/wooden2.jpg" }
  ],
  shekla: [
    { title: "Traditional Shekla", price: "35.00", seller: "Pottery Masters", image: "/images/shekla1.jpg" },
    { title: "Decorative Pot", price: "55.00", seller: "Clay Artists", image: "/images/shekla2.jpg" }
  ]
}

export default function SculptureType() {
  const router = useRouter()
  const { type } = router.query
  const items = sculptureItems[type] || []

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-center mb-8 capitalize">{type} Sculptures</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <CategoryCard key={index} {...item} />
          ))}
        </div>
      </div>
    </Layout>
  )
}