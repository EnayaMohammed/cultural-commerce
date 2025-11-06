import { ThemeProvider } from '../contexts/ThemeContext'
import Navbar from './Navbar'
import Footer from './Footer'

function LayoutContent({ children }) {
  return (
    <div className="min-h-screen bg-background dark:bg-background-dark ethiopian-pattern transition-colors duration-300">
      <Navbar />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </div>
  )
}

export default function Layout({ children }) {
  return (
    <ThemeProvider>
      <LayoutContent>{children}</LayoutContent>
    </ThemeProvider>
  )
}