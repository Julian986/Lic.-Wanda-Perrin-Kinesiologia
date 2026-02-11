import { StarIcon } from '@heroicons/react/24/solid'

type Testimonio = {
	nombre: string
	texto: string
	rating: number
	fecha: string
	fuente: string
	avatar: string
}

const testimonios: Testimonio[] = [
	{
		nombre: 'Diego F.',
		texto: 'Gracias a Wanda pude rehabilitarme de una hernia cervical que no me permitía vivir con normalidad. Una persona destacable en su trato humano y su calidez. Profesionalmente de diez!',
		rating: 5,
		fecha: 'Nov 2024',
		fuente: 'Google',
		avatar: 'https://res.cloudinary.com/dzoupwn0e/image/upload/v1770817655/unnamed_62_hnylmq.webp',
	},
	{
		nombre: 'Carla',
		texto: 'Excelente atención',
		rating: 5,
		fecha: 'Oct 2023',
		fuente: 'Google',
		avatar: 'https://res.cloudinary.com/dzoupwn0e/image/upload/v1770817655/unnamed_57_owg8so.webp',
	},
	{
		nombre: 'Elena',
		texto: 'Excelente profesional!',
		rating: 5,
		fecha: 'Sep 2022',
		fuente: 'Doctoralia',
		avatar: 'https://res.cloudinary.com/dzoupwn0e/image/upload/v1770817655/unnamed_58_wivsoa.webp',
	},
	{
		nombre: 'Eva Maiq',
		texto: '100% recomendable. Te vas mejor en mejor estado del que llegaste. Wanda me acompaño en todo el proceso de recuperacion de una lesion, siempre muy comprometida con mi estado de salud y de mejoria.',
		rating: 5,
		fecha: 'Ago 2024',
		fuente: 'Google',
		avatar: 'https://res.cloudinary.com/dzoupwn0e/image/upload/v1770817654/unnamed_59_tzezwc.webp',
	},
	{
		nombre: 'Lucía Benitez',
		texto: 'Excelente el profesionalismo. Siempre atenta y con la mejor predisposición para atacar todas mis dolencias.',
		rating: 5,
		fecha: 'Jul 2023',
		fuente: 'Doctoralia',
		avatar: 'https://res.cloudinary.com/dzoupwn0e/image/upload/v1770817654/unnamed_60_rbtwdp.webp',
	},
	{
		nombre: 'Sabrina Denk',
		texto: 'La súper recomiendo.',
		rating: 5,
		fecha: 'Jun 2022',
		fuente: 'Google',
		avatar: 'https://res.cloudinary.com/dzoupwn0e/image/upload/v1770817654/unnamed_61_nom8sq.webp',
	},
]

// Eliminado: ya no usamos iniciales para el avatar

export default function Testimonios() {
  return (
    <section id="testimonios" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 text-center">Testimonios</h2>
        <p className="mt-2 text-slate-600 text-center max-w-2xl mx-auto">Lo que dicen mis pacientes sobre los tratamientos de kinesiología.</p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonios.map((t) => (
            <blockquote key={t.nombre} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <img src={t.avatar} alt={`Foto de ${t.nombre}`} className="h-10 w-10 rounded-full object-cover ring-1 ring-slate-200" />
                <div className="min-w-0">
                  <div className="font-medium text-slate-900 truncate">{t.nombre}</div>
                  <div className="text-xs text-slate-500 truncate">{t.fuente} • {t.fecha}</div>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-1" aria-label={`${t.rating} de 5`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className={`h-4 w-4 ${i < t.rating ? 'text-yellow-400' : 'text-slate-300'}`} />
                ))}
              </div>

              <p className="mt-3 text-slate-700">“{t.texto}”</p>
            </blockquote>
          ))}
        </div>

      </div>
    </section>
  )
}




