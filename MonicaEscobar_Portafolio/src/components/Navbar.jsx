import { useState, useEffect, useCallback } from 'react'

const NAV_LINKS = [
  { href: '#hero', label: 'Inicio' },
  { href: '#about', label: 'Sobre mí' },
  { href: '#skills', label: 'Habilidades' },
  { href: '#projects', label: 'Proyectos' },
  { href: '#contact', label: 'Contacto' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = useCallback(() => setIsOpen(false), [])

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-space-950/85 backdrop-blur-lg border-b border-white/5 shadow-lg shadow-black/10'
          : 'bg-transparent'
      }`}
      role="navigation"
      aria-label="Navegación principal"
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#hero" className="text-lg font-display font-bold text-white tracking-tight rounded-lg transition-colors">
          ME<span className="text-nebula-400">.</span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm text-frost-200/70">
          {NAV_LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="relative py-1 rounded-md after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-nebula-400 after:transition-all after:duration-300 hover:after:w-full hover:text-nebula-400 transition-colors"
            >
              {label}
            </a>
          ))}
        </div>

        <button
          onClick={() => setIsOpen((prev) => !prev)}
          className="md:hidden relative w-6 h-5 flex flex-col justify-between rounded-md"
          aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isOpen}
        >
          <span
            className={`block h-px w-full bg-frost-200 transition-all duration-300 origin-center ${
              isOpen ? 'rotate-45 translate-y-[9px]' : ''
            }`}
          />
          <span
            className={`block h-px w-full bg-frost-200 transition-all duration-300 ${
              isOpen ? 'opacity-0 scale-x-0' : ''
            }`}
          />
          <span
            className={`block h-px w-full bg-frost-200 transition-all duration-300 origin-center ${
              isOpen ? '-rotate-45 -translate-y-[9px]' : ''
            }`}
          />
        </button>
      </div>

      <div
        className={`md:hidden fixed inset-0 top-16 z-40 transition-all duration-300 ${
          isOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          onClick={close}
          aria-hidden="true"
        />
        <div
          className={`absolute top-0 right-0 w-72 h-[calc(100vh-4rem)] bg-space-900/95 backdrop-blur-xl border-l border-white/5 shadow-2xl shadow-black/30 transition-all duration-300 ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex flex-col gap-2 p-8 pt-12">
            {NAV_LINKS.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                onClick={close}
                className="text-lg text-frost-200/70 hover:text-nebula-400 transition-colors py-3 px-4 rounded-lg hover:bg-white/5"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}
