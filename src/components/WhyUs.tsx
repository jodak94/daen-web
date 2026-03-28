const stats = [
  { value: '+15', label: 'Años de experiencia',  description: 'Trayectoria comprobada en diagnóstico clínico' },
  { value: '+50K', label: 'Análisis realizados',  description: 'Resultados entregados con precisión y confiabilidad' },
  { value: '5',   label: 'Profesionales',         description: 'Equipo certificado en bioquímica y microbiología' },
  { value: '24h', label: 'Promedio de respuesta', description: 'Resultados disponibles en el menor tiempo posible' },
];

const reasons = [
  'Equipos calibrados y certificados por organismos nacionales',
  'Resultados disponibles por correo electrónico o retiro en sala',
  'Personal médico disponible para consultas sobre tus resultados',
  'Sistema de gestión de calidad con trazabilidad completa',
  'Amplio horario de atención de lunes a sábado',
  'Ambiente cómodo, limpio y con atención personalizada',
];

export default function WhyUs() {
  return (
    <section className="py-28" style={{ backgroundColor: 'var(--green-dark)' }}>
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-14">
          <span
            className="inline-block text-xs font-semibold tracking-widest uppercase mb-4"
            style={{ color: 'var(--green-light)', fontFamily: 'var(--font-body, system-ui)' }}
          >
            Por Qué Elegirnos
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-heading, system-ui)',
              fontSize: 'clamp(28px, 3.5vw, 44px)',
              fontWeight: 700,
              lineHeight: 1.15,
              color: '#ffffff',
              letterSpacing: '-0.02em',
            }}
          >
            Confianza respaldada por resultados
          </h2>
          <p
            className="mt-4 max-w-2xl mx-auto"
            style={{
              fontFamily: 'var(--font-body, system-ui)',
              fontSize: '15px',
              color: 'rgba(255,255,255,0.6)',
              lineHeight: 1.75,
            }}
          >
            Elegir el laboratorio correcto marca la diferencia en tu diagnóstico.
            En DAEN Lab nos comprometemos con tu salud cada día.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-xl"
              style={{ backgroundColor: 'rgba(255,255,255,0.08)' }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-heading, system-ui)',
                  fontSize: '52px',
                  fontWeight: 800,
                  color: '#ffffff',
                  lineHeight: 1,
                  marginBottom: '6px',
                  letterSpacing: '-0.02em',
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-body, system-ui)',
                  fontSize: '13px',
                  fontWeight: 500,
                  color: 'var(--green-light)',
                  marginBottom: '4px',
                }}
              >
                {stat.label}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-body, system-ui)',
                  fontSize: '12px',
                  color: 'rgba(255,255,255,0.42)',
                  lineHeight: 1.5,
                }}
              >
                {stat.description}
              </div>
            </div>
          ))}
        </div>

        {/* Reasons */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {reasons.map((reason, i) => (
            <div
              key={i}
              className="flex items-start gap-3 px-5 py-4 rounded-xl"
              style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}
            >
              <div
                className="flex-shrink-0 mt-1 rounded-full"
                style={{ width: '8px', height: '8px', backgroundColor: 'var(--green-mid)' }}
              />
              <p
                style={{
                  fontFamily: 'var(--font-body, system-ui)',
                  fontSize: '14px',
                  color: 'rgba(255,255,255,0.72)',
                  lineHeight: 1.7,
                }}
              >
                {reason}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
