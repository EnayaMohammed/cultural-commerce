import { useRouter } from 'next/router'
import Layout from '../../components/Layout'
import CategoryCard from '../../components/CategoryCard'

const dressItems = {
  traditional: [
    { title: "White Habesha Kemis", price: "65.00", seller: "Addis Fashion", image: "/images/kemis1.jpg" },
    { title: "Colorful Kemis", price: "75.00", seller: "Sheba Designs", image: "/images/kemis2.jpg" },
    { title: "Wedding Kemis", price: "120.00", seller: "Royal Attire", image: "/images/kemis3.jpg" }
  ],
  netela: [
    { title: "Cotton Netela", price: "25.00", seller: "Weavers Guild", image: "/images/netela1.jpg" },
    { title: "Silk Netela", price: "45.00", seller: "Luxury Textiles", image: "/images/netela2.jpg" }
  ],
  jewelry: [
    { title: "Silver Cross Necklace", price: "85.00", seller: "Lalibela Silver", image: "/images/jewelry1.jpg" },
    { title: "Gold Earrings", price: "120.00", seller: "Axum Gold", image: "/images/jewelry2.jpg" }
  ]
}

export default function DressType() {
  const router = useRouter()
  const { type } = router.query
  const items = dressItems[type] || []

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-center mb-8 capitalize">{type} Collection</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <CategoryCard key={index} {...item} />
          ))}
        </div>
      </div>
    </Layout>
  )
}