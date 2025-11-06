import Link from 'next/link'
import { useRouter } from 'next/router'
import { useTheme } from '../contexts/ThemeContext'

export default function Navbar() {
  const router = useRouter()
  const { darkMode, toggleDarkMode } = useTheme()

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Coffee', href: '/coffee' },
    { name: 'Dress', href: '/dress' },
    { name: 'Sculpture', href: '/sculpture' },
    { name: 'Cafe', href: '/cafe' },
    { name: 'Investment', href: '/investment' },
    { name: 'Contact', href: '/contact' },
  ]

  return (
    <nav className="glass sticky top-0 z-50 shadow-lg border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
              <span className="text-white font-bold text-xl">ፊ</span>
            </div>
            <div>
              <span className="text-2xl font-playfair font-bold text-primary dark:text-primary-dark block leading-6">
                Ethiopian
              </span>
              <span className="text-sm text-gray-600 dark:text-gray-300 font-medium">
                Heritage Market
              </span>
            </div>
          </Link>
          
          {/* Navigation & Theme Toggle */}
          <div className="flex items-center space-x-6">
            {/* Navigation Links */}
            <div className="hidden md:flex space-x-6">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`relative font-medium transition-all duration-300 px-3 py-2 rounded-lg ${
                    router.pathname === item.href
                      ? 'text-primary dark:text-primary-dark bg-white/20 dark:bg-white/10 font-semibold'
                      : 'text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary-dark hover:bg-white/10'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button className="p-2 rounded-lg bg-white/20 dark:bg-white/10">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-3 rounded-2xl bg-white/20 dark:bg-white/10 hover:bg-white/30 transition-all duration-300 group"
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <svg className="w-5 h-5 text-yellow-300 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="w-5 h-5 text-gray-700 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}