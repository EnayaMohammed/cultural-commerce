import Link from 'next/link'
import Image from 'next/image'

export default function CategoryCard({ 
  title, 
  description, 
  image, 
  href, 
  price, 
  seller, 
  featured, 
  wide, 
  className = '',
  onClick 
}) {
  
  const handleClick = (e) => {
    if (onClick) {
      e.preventDefault()
      onClick({ title, description, image, price, seller })
    }
  }

  return (
    <Link href={href || '#'}>
      <div 
        onClick={handleClick}
        className={`category-card rounded-2xl overflow-hidden cursor-pointer group relative bg-card dark:bg-card-dark ${className} ${
          wide ? 'lg:col-span-2' : ''
        } ${featured ? 'md:col-span-2' : ''} transition-all duration-300`}
      >
        {/* Enhanced Image Container */}
        <div className={`relative overflow-hidden ${
          featured ? 'h-80' : wide ? 'h-72' : 'h-64'
        }`}>
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          {/* Enhanced Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
          
          {/* Enhanced Price Badge */}
          {price && (
            <div className="absolute top-4 right-4 price-tag transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-lg">
              ${price}
            </div>
          )}

          {/* Seller Badge */}
          {seller && (
            <div className="absolute top-4 left-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm backdrop-blur-sm">
              {seller}
            </div>
          )}

          {/* Hover Effect Indicator */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300">
            <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
              <svg className="w-6 h-6 text-white animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13l-3 3m0 0l-3-3m3 3V8m0 13a9 9 0 110-18 9 9 0 010 18z" />
              </svg>
            </div>
          </div>
        </div>
        
        {/* Enhanced Content */}
        <div className={`p-6 relative ${wide ? 'text-center' : ''}`}>
          <h3 className={`font-playfair font-bold text-gray-800 dark:text-white mb-3 group-hover:text-primary dark:group-hover:text-primary-dark transition-colors duration-300 ${
            wide ? 'text-2xl' : 'text-xl'
          }`}>
            {title}
          </h3>
          <p className={`text-gray-600 dark:text-gray-300 mb-4 leading-relaxed ${
            wide ? 'text-lg' : 'text-base'
          }`}>
            {description}
          </p>
          
          {/* Enhanced Footer */}
          <div className={`flex items-center justify-between ${wide ? 'justify-center space-x-6' : ''}`}>
            {seller && (
              <span className="text-sm text-gray-500 dark:text-gray-400 font-medium transition-colors duration-300">
                By {seller}
              </span>
            )}
            
            {/* View Details Button */}
            <div className="flex items-center space-x-2 text-primary dark:text-primary-dark font-semibold group-hover:translate-x-2 transition-transform duration-300">
              <span>View Details</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}