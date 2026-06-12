import { useState } from 'react'
import { Mail, Send, CheckCircle2, Loader2 } from 'lucide-react'

const SOCIAL_LINKS = [
  {
    label: 'GitHub',
    href: 'https://github.com/YV-8',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/monica-escobar-plaza',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: 'Correo',
    href: 'mailto:escobarplazamonica@gmail.com',
    icon: <Mail size={20} strokeWidth={1.5} />,
  },
]

export default function Contact() {
  const [status, setStatus] = useState('idle')

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('loading')
    setTimeout(() => setStatus('success'), 1500)
  }

  const handleReset = () => {
    setStatus('idle')
  }

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-nebula-400 text-sm">04.</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white">Contacto</h2>
          <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
        </div>

        <div className="grid md:grid-cols-5 gap-16 md:gap-20 items-start">
          <div className="md:col-span-2 space-y-6">
            <p className="text-lg text-frost-200/70 leading-relaxed">
              ¿Tienes un proyecto en mente, una idea que quieras desarrollar o simplemente
              quieres conectar? Estoy abierta a colaborar, aprender y construir cosas
              interesantes juntos.
            </p>

            <div className="space-y-3">
              {SOCIAL_LINKS.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                  className="flex items-center gap-3 text-sm text-frost-200/50 hover:text-nebula-400 transition-colors duration-300 w-fit rounded-md"
                >
                  <span className="shrink-0">{icon}</span>
                  {label === 'Correo' ? 'escobarplazamonica@gmail.com' : `/${label}`}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center p-10 rounded-xl bg-space-800/40 border border-white/5 text-center space-y-4">
                <span className="text-aurora-400">
                  <CheckCircle2 size={48} strokeWidth={1.5} />
                </span>
                <p className="text-xl font-display font-semibold text-white">
                  ¡Mensaje enviado!
                </p>
                <p className="text-sm text-frost-200/60 max-w-xs">
                  Gracias por escribirme. Te responderé lo antes posible.
                </p>
                <button
                  onClick={handleReset}
                  className="mt-2 text-sm text-nebula-400 hover:text-nebula-300 transition-colors underline underline-offset-4 rounded-md"
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-frost-200/60 mb-1.5">
                    Nombre
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    disabled={status === 'loading'}
                    className="w-full px-4 py-3 bg-space-800/40 border border-white/10 rounded-xl text-white text-sm placeholder:text-frost-200/20 focus:outline-none focus:border-nebula-500 focus:ring-1 focus:ring-nebula-500/30 transition-all duration-300 disabled:opacity-50"
                    placeholder="Tu nombre"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-frost-200/60 mb-1.5">
                    Correo electrónico
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    disabled={status === 'loading'}
                    className="w-full px-4 py-3 bg-space-800/40 border border-white/10 rounded-xl text-white text-sm placeholder:text-frost-200/20 focus:outline-none focus:border-nebula-500 focus:ring-1 focus:ring-nebula-500/30 transition-all duration-300 disabled:opacity-50"
                    placeholder="tu@correo.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-frost-200/60 mb-1.5">
                    Mensaje
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    required
                    disabled={status === 'loading'}
                    className="w-full px-4 py-3 bg-space-800/40 border border-white/10 rounded-xl text-white text-sm placeholder:text-frost-200/20 focus:outline-none focus:border-nebula-500 focus:ring-1 focus:ring-nebula-500/30 transition-all duration-300 resize-none disabled:opacity-50"
                    placeholder="Cuéntame sobre tu proyecto..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full flex items-center justify-center gap-2 px-8 py-3 bg-nebula-500 hover:bg-nebula-400 disabled:bg-nebula-500/50 text-white rounded-xl font-medium transition-all duration-300 shadow-lg shadow-nebula-500/20 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send size={16} strokeWidth={1.5} />
                      Enviar mensaje
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
