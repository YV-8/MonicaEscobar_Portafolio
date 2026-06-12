export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-6 pt-16"
    >
      <div className="text-center max-w-4xl">
        <p className="text-nebula-400 font-mono text-sm mb-5 tracking-[0.2em] uppercase animate-fade-in-up">
          Hola, mi nombre es
        </p>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-[1.1] mb-3 animate-fade-in-up" style={{ animationDelay: '0.12s' }}>
          Monica Escobar{' '}
          <span className="block text-white/90">Plaza</span>
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl text-gradient font-display font-semibold mb-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          Desarrolladora FullStack
        </p>

        <p className="text-base sm:text-lg text-frost-200/70 leading-relaxed max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.28s' }}>
          Estudiante de Ingeniería en Desarrollo de Software. Transformo problemas complejos en
          soluciones sólidas y creativas, tanto en el backend como en el frontend.
        </p>

        <div className="mt-10 flex items-center justify-center gap-4 flex-wrap animate-fade-in-up" style={{ animationDelay: '0.36s' }}>
          <a
            href="#projects"
            className="group relative px-8 py-3.5 bg-nebula-500 text-white rounded-xl font-medium overflow-hidden transition-all duration-300 shadow-lg shadow-nebula-500/25 hover:shadow-nebula-500/40 hover:-translate-y-0.5"
          >
            <span className="relative z-10">Ver mis Proyectos</span>
            <span className="absolute inset-0 bg-nebula-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>

          <a
            href="#contact"
            className="group relative px-8 py-3.5 border border-frost-500/30 text-frost-300 rounded-xl font-medium overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:border-frost-400 hover:text-frost-200"
          >
            <span className="relative z-10">Contactar</span>
          </a>
        </div>
      </div>
    </section>
  )
}
