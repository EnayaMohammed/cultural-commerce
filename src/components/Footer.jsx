import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-primary to-secondary dark:from-primary-dark dark:to-secondary-dark text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">ፊ</span>
              </div>
              <div>
                <h3 className="text-xl font-playfair font-bold">Ethiopian Heritage</h3>
                <p className="text-white/80 text-sm">Preserving Culture, Empowering Communities</p>
              </div>
            </div>
            <p className="text-white/80 leading-relaxed">
              Discover authentic Ethiopian products and investment opportunities while supporting 
              local artisans and preserving centuries-old traditions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-playfair font-semibold text-lg mb-4">Quick Links</h4>
            <div className="space-y-2">
              <Link href="/coffee" className="block text-white/80 hover:text-white transition-colors">Coffee</Link>
              <Link href="/dress" className="block text-white/80 hover:text-white transition-colors">Traditional Dress</Link>
              <Link href="/sculpture" className="block text-white/80 hover:text-white transition-colors">Sculpture</Link>
              <Link href="/cafe" className="block text-white/80 hover:text-white transition-colors">Cafe</Link>
              <Link href="/investment" className="block text-white/80 hover:text-white transition-colors">Investment</Link>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-playfair font-semibold text-lg mb-4">Contact Us</h4>
            <div className="space-y-2 text-white/80">
              <p>📍 Addis Ababa, Ethiopia</p>
              <p>📞 +251 911 234 567</p>
              <p>✉️ hello@ethiopianheritage.com</p>
              <Link href="/contact" className="inline-block mt-4 btn-secondary border-white text-white hover:bg-white hover:text-primary">
                Get In Touch
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 mt-8 pt-8 text-center">
          <p className="text-white/70">
            &copy; 2024 Ethiopian Heritage Marketplace. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}