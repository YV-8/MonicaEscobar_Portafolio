import { Code2, Server, Database, Wrench } from 'lucide-react'

const CATEGORIES = [
  {
    title: 'Frontend',
    icon: Code2,
    skills: ['HTML', 'CSS', 'React', 'JavaScript', 'XML'],
  },
  {
    title: 'Backend',
    icon: Server,
    skills: ['Java', 'C#', '.NET', 'Python'],
  },
  {
    title: 'Bases de datos',
    icon: Database,
    skills: ['MySQL', 'MongoDB'],
  },
  {
    title: 'Herramientas',
    icon: Wrench,
    skills: ['Docker', 'Git', 'Visual Studio', 'Postman', 'Swagger'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-nebula-400 text-sm">02.</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white">Habilidades</h2>
          <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CATEGORIES.map(({ title, icon: Icon, skills }) => (
            <div
              key={title}
              className="group p-6 rounded-xl bg-space-800/40 border border-white/5 hover:border-nebula-500/30 hover:bg-space-800/60 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="text-nebula-400/70 group-hover:text-nebula-400 transition-colors duration-300">
                  <Icon size={20} strokeWidth={1.5} />
                </span>
                <h3 className="text-white font-display font-semibold text-base">{title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 text-xs font-medium rounded-full bg-space-700/60 text-frost-200/70 border border-white/5 group-hover:border-nebula-500/15 group-hover:text-nebula-300 transition-all duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
