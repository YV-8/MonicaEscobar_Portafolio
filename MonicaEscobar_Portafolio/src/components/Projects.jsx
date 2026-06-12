import { ExternalLink } from 'lucide-react'

const GithubIcon = ({ size = 15, strokeWidth = 1.5 }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" width={size} height={size}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
)

const PROJECTS = [
  {
    title: 'Api Users Ideas',
    description:
      'API diseñada para eliminar el bloqueo creativo en equipos de trabajo. Centraliza, organiza y gestiona ideas de proyectos, facilitando la comunicación y alineación entre equipos para convertir conceptos dispersos en iniciativas viables.',
    tags: ['Java', 'C#', '.NET', 'Swagger', 'Postman', 'Docker', 'Git', 'Scrum'],
    repo: 'https://github.com/YV-8/Api-CIS-Legacy-',
    gradient: 'from-violet-600 via-purple-600 to-indigo-700',
  },
  {
    title: 'Agentes de IA',
    description:
      'Asistente inteligente que integra datos climáticos en tiempo real con un catálogo de vestimenta para recomendar prendas óptimas según el clima. Resuelve la incertidumbre diaria de "qué ponerme" combinando APIs de clima, conocimiento de producto e IA generativa.',
    tags: ['JavaScript', 'Google Cloud', 'Git'],
    repo: 'https://github.com/YV-8/Agents-AI',
    gradient: 'from-cyan-600 via-blue-600 to-indigo-700',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-nebula-400 text-sm">03.</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white">Proyectos</h2>
          <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map(({ title, description, tags, repo, gradient }) => (
            <article
              key={title}
              className="group rounded-2xl bg-space-800/40 border border-white/5 overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-nebula-500/20 hover:shadow-xl hover:shadow-black/20"
            >
              <div
                className={`h-44 bg-gradient-to-br ${gradient} flex items-end p-6`}
              >
                <h3 className="text-xl font-display font-bold text-white drop-shadow-lg">
                  {title}
                </h3>
              </div>

              <div className="p-6 space-y-4">
                <p className="text-sm text-frost-200/60 leading-relaxed">
                  {description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 text-xs font-mono text-frost-200/50 bg-space-700/50 rounded-md border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-1">
                  <a
                    href={repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs font-medium text-frost-200/60 hover:text-nebula-400 transition-colors duration-300"
                  >
                    <GithubIcon size={15} strokeWidth={1.5} />
                    Ver Código
                  </a>
                  <a
                    href={repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs font-medium text-frost-200/60 hover:text-nebula-400 transition-colors duration-300"
                  >
                    <ExternalLink size={15} strokeWidth={1.5} />
                    Demo en Vivo
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
