import { profile, navLinks } from '../data/profile'
import { useEffect, useState } from 'react'

function Navbar() {
      const [progress, setProgress] = useState(0)

      useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY
      const total = document.documentElement.scrollHeight - window.innerHeight
      setProgress(total > 0 ? scrolled / total : 0)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  return (
    <header className="sticky top-0 z-20 bg-[#111317] border-b border-white/10">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#top" className="text-lg font-bold text-white">
          {profile.name}
          <span className="text-amber-400">.</span>
        </a>

        <div className="flex items-center gap-6 text-sm text-gray-300">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-amber-400">
              {link.label}
            </a>
          ))}

          <a
            href={profile.resume}
            download
            className="rounded-full bg-amber-400 px-4 py-2 font-semibold text-black"
          >
            Resume ↓
          </a>
        </div>
      </nav>
      <div
        className="h-[3px] bg-amber-400"
        style={{ width: `${progress * 100}%` }}
      />
    </header>
  )
}

export default Navbar