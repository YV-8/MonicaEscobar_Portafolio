const QUICK_FACTS = [
  {
    label: 'Enfoque',
    value: 'Fullstack',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    label: 'Formación',
    value: 'Ing. en Desarrollo de Software',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342" />
      </svg>
    ),
  },
  {
    label: 'Interés',
    value: 'Agentes de IA · Liderazgo técnico',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
      </svg>
    ),
  },
]

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-nebula-400 text-sm">01.</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white">Sobre mí</h2>
          <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
        </div>

        <div className="grid md:grid-cols-5 gap-12">
          <div className="md:col-span-3 text-frost-200/60 leading-relaxed space-y-5 text-base md:text-lg">
            <p>
              <span className="text-nebula-300 font-medium">Monica Escobar Plaza</span>
              . Mi camino en el desarrollo de software comenzó siendo caótico. Al principio,
              enfrentarme al código me generaba temor, pero descubrir el impacto de la
              programación transformó ese miedo en pasión.
            </p>

            <p>
              Para mí, programar es otra forma de hacer arte. El dibujo me enseñó a ver el
              mundo desde perspectivas distintas, y hoy aplico esa misma mirada creativa
              para construir soluciones tecnológicas —tanto en la lógica del backend como en
              la experiencia del frontend.
            </p>

            <p>
              Aunque disfruto explorar el diseño en el Frontend y la innovación con agentes
              de IA, mi verdadera fortaleza está en el Backend. La estructura lógica y la
              resolución de problemas complejos son lo que más me apasiona.
            </p>

            <p>
              Hoy, como estudiante de Ingeniería de Software, me enfoco en perfeccionar
              estas tecnologías para construir software que sea tan robusto en su lógica
              como creativo en su concepción.
            </p>
          </div>

          <div className="md:col-span-2">
            <div className="sticky top-28 space-y-4 p-6 rounded-2xl bg-space-800/40 border border-white/5 backdrop-blur-sm">
              {QUICK_FACTS.map(({ label, value, icon }) => (
                <div key={label} className="flex items-start gap-4 py-3">
                  <span className="text-nebula-400/70 shrink-0 mt-0.5">
                    {icon}
                  </span>
                  <div>
                    <p className="text-xs text-frost-200/30 font-mono uppercase tracking-wider mb-0.5">
                      {label}
                    </p>
                    <p className="text-sm text-frost-200/80 font-medium">
                      {value}
                    </p>
                  </div>
                </div>
              ))}

              <div className="border-t border-white/5 pt-4 mt-2">
                <p className="text-xs text-frost-200/30 font-mono uppercase tracking-wider mb-2">
                  Stack actual
                </p>
                <div className="flex flex-wrap gap-2">
                  {['React', 'Node.js', 'Python', 'TypeScript', 'Tailwind'].map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs rounded-md bg-nebula-500/10 text-nebula-300 border border-nebula-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
