import { UserIcon, HeartIcon, CogIcon, SparklesIcon, FireIcon, ShieldCheckIcon } from '@heroicons/react/24/outline'

const servicios = [
  {
    icon: UserIcon,
    titulo: 'Rehabilitación ortopédica',
    descripcion: 'Recuperación de lesiones musculoesqueléticas, fracturas y post-operatorios.',
  },
  {
    icon: HeartIcon,
    titulo: 'Kinesiología respiratoria',
    descripcion: 'Tratamientos para mejorar la función pulmonar y capacidad respiratoria.',
  },
  {
    icon: CogIcon,
    titulo: 'Rehabilitación neurológica',
    descripcion: 'Terapias especializadas para accidentes cerebrovasculares y lesiones neurológicas.',
  },
  {
    icon: SparklesIcon,
    titulo: 'Kinesiología deportiva',
    descripcion: 'Prevención y tratamiento de lesiones deportivas, optimización del rendimiento.',
  },
  {
    icon: FireIcon,
    titulo: 'Drenaje linfático',
    descripcion: 'Técnicas manuales para reducir edemas y mejorar la circulación linfática.',
  },
  {
    icon: ShieldCheckIcon,
    titulo: 'Kinesiología laboral',
    descripcion: 'Evaluación y prevención de lesiones relacionadas con el trabajo.',
  },
]

export default function Servicios() {
  return (
    <section id="servicios" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 text-center">Servicios de Kinesiología</h2>
        <p className="mt-2 text-slate-600 text-center max-w-2xl mx-auto">Ofrezco tratamientos personalizados de kinesiología con técnicas modernas y un enfoque integral para tu recuperación y bienestar.</p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {servicios.map(({ icon: Icon, titulo, descripcion }) => (
            <div key={titulo} className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-white border border-emerald-200 text-emerald-600 flex items-center justify-center">
                <Icon className="w-7 h-7" />
              </div>
              <h3 className="mt-4 font-semibold text-slate-900">{titulo}</h3>
              <p className="mt-2 text-slate-600 text-sm leading-relaxed">{descripcion}</p>
              <a href="#contacto" className="mt-4 inline-block text-emerald-600 font-medium hover:underline">Más información</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}



