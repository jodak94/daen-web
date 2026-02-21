const stats = [
  { value: '+15', label: 'Años de experiencia', description: 'Trayectoria comprobada en diagnóstico clínico' },
  { value: '+50K', label: 'Análisis realizados', description: 'Resultados entregados con precisión y confiabilidad' },
  { value: '5', label: 'Profesionales', description: 'Equipo certificado en bioquímica y microbiología' },
  { value: '24h', label: 'Promedio de respuesta', description: 'Resultados disponibles en el menor tiempo posible' },
];

const reasons = [
  { icon: '✅', text: 'Equipos calibrados y certificados por organismos nacionales' },
  { icon: '✅', text: 'Resultados disponibles por correo electrónico o retiro en sala' },
  { icon: '✅', text: 'Personal médico disponible para consultas sobre tus resultados' },
  { icon: '✅', text: 'Sistema de gestión de calidad con trazabilidad completa' },
  { icon: '✅', text: 'Amplio horario de atención de lunes a sábado' },
  { icon: '✅', text: 'Ambiente cómodo, limpio y con atención personalizada' },
];

export default function WhyUs() {
  return (
    <section className="py-24 bg-[#2D7A27]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="text-green-200 font-semibold text-sm uppercase tracking-widest">
            Por Qué Elegirnos
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-3 mb-4">
            Confianza respaldada por resultados
          </h2>
          <p className="text-green-100 max-w-2xl mx-auto">
            Elegir el laboratorio correcto marca la diferencia en tu diagnóstico.
            En DAEN Lab nos comprometemos con tu salud cada día.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white/10 backdrop-blur rounded-2xl p-6 text-center">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-green-200 font-semibold mb-1">{stat.label}</div>
              <div className="text-green-100 text-xs">{stat.description}</div>
            </div>
          ))}
        </div>

        {/* Reasons */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {reasons.map((reason) => (
            <div key={reason.text} className="flex items-start gap-3 bg-white/10 rounded-xl px-5 py-4">
              <span className="text-lg flex-shrink-0">{reason.icon}</span>
              <p className="text-white text-sm leading-relaxed">{reason.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
