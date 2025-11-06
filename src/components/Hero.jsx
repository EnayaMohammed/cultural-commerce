export default function Hero() {
  return (
    <div className="relative bg-gradient-to-r from-primary to-secondary dark:from-primary-dark dark:to-secondary-dark text-white py-24 overflow-hidden transition-colors duration-300">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10 ethiopian-pattern"></div>
      
      {/* Floating elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-secondary rounded-full opacity-20 animate-float transition-colors duration-300"></div>
      <div className="absolute bottom-10 right-10 w-16 h-16 bg-white rounded-full opacity-20 animate-float transition-colors duration-300" style={{animationDelay: '1s'}}></div>
      <div className="absolute top-1/2 right-1/4 w-12 h-12 bg-accent rounded-full opacity-30 animate-float transition-colors duration-300" style={{animationDelay: '2s'}}></div>
      
      <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
        <h1 className="text-6xl font-playfair font-bold mb-6 animate-fade-in-up dark:text-white">
          Discover Ethiopian <span className="text-secondary">Heritage</span>
        </h1>
        <p className="text-xl mb-8 max-w-2xl mx-auto leading-relaxed animate-fade-in-up dark:text-gray-100" style={{animationDelay: '0.2s'}}>
          Experience the rich tapestry of Ethiopian culture through authentic products, 
          traditional crafts, and unique investment opportunities.
        </p>
        <div className="flex justify-center space-x-4 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
          <button className="btn-primary">
            Explore Collection
          </button>
          <button className="btn-secondary border-white text-white hover:bg-white hover:text-primary dark:hover:bg-white dark:hover:text-primary-dark">
            Learn More
          </button>
        </div>
      </div>
    </div>
  )
}