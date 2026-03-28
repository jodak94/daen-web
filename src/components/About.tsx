const values = [
  {
    num: '01',
    title: 'Precisión',
    description: 'Equipos de última generación y protocolos rigurosos garantizan resultados exactos en cada análisis.',
  },
  {
    num: '02',
    title: 'Confianza',
    description: 'Más de una década construyendo relaciones sólidas con pacientes, médicos y clínicas de la región.',
  },
  {
    num: '03',
    title: 'Rapidez',
    description: 'Entregamos resultados en el menor tiempo posible, sin comprometer la calidad del análisis.',
  },
];

export default function About() {
  return (
    <section id="quienes-somos" className="py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">

          {/* Left — text */}
          <div>
            <span
              className="inline-block text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ color: 'var(--green)', fontFamily: 'var(--font-body, system-ui)' }}
            >
              Quiénes Somos
            </span>

            <h2
              className="mb-6"
              style={{
                fontFamily: 'var(--font-heading, system-ui)',
                fontSize: 'clamp(28px, 3.5vw, 44px)',
                fontWeight: 700,
                lineHeight: 1.15,
                color: 'var(--text)',
                letterSpacing: '-0.02em',
              }}
            >
              Décadas de experiencia al servicio de tu salud
            </h2>

            <p
              className="mb-5"
              style={{
                fontFamily: 'var(--font-body, system-ui)',
                fontSize: '15px',
                lineHeight: 1.85,
                fontWeight: 400,
                color: 'var(--text-soft)',
              }}
            >
              DAEN Lab nació con la misión de brindar servicios de diagnóstico clínico de alta
              calidad, accesibles y oportunos. Desde nuestros inicios, hemos atendido a miles
              de pacientes con el compromiso de ofrecer resultados precisos que apoyen las
              decisiones médicas.
            </p>

            <p
              className="mb-8"
              style={{
                fontFamily: 'var(--font-body, system-ui)',
                fontSize: '15px',
                lineHeight: 1.85,
                fontWeight: 400,
                color: 'var(--text-soft)',
              }}
            >
              Contamos con profesionales certificados en bioquímica, microbiología y diagnóstico
              molecular, respaldados por tecnología de vanguardia y un sistema de calidad
              alineado con estándares internacionales.
            </p>

            <div
              className="rounded-xl p-5"
              style={{
                backgroundColor: 'var(--green-tint)',
                borderLeft: '4px solid var(--green)',
              }}
            >
              <p
                style={{
                  fontFamily: 'var(--font-body, system-ui)',
                  fontSize: '15px',
                  fontStyle: 'italic',
                  fontWeight: 400,
                  color: 'var(--green-dark)',
                  lineHeight: 1.7,
                }}
              >
                "Nuestra visión es ser el laboratorio de referencia en la región, distinguido
                por la excelencia científica y el trato humano a cada paciente."
              </p>
            </div>
          </div>

          {/* Right — numbered values */}
          <div className="flex flex-col gap-5 mt-2">
            {values.map((v) => (
              <div
                key={v.num}
                className="flex gap-5 p-6 rounded-xl transition-colors duration-200"
                style={{ backgroundColor: 'var(--off-white)', border: '1px solid rgba(45,122,39,0.08)' }}
              >
                <div
                  className="flex-shrink-0 font-bold text-lg leading-none mt-0.5"
                  style={{ color: 'var(--green)', fontFamily: 'var(--font-heading, system-ui)', opacity: 0.5 }}
                >
                  {v.num}
                </div>
                <div>
                  <h3
                    className="mb-1.5 font-semibold"
                    style={{
                      fontFamily: 'var(--font-heading, system-ui)',
                      fontSize: '18px',
                      color: 'var(--text)',
                    }}
                  >
                    {v.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: 'var(--font-body, system-ui)',
                      fontSize: '14px',
                      lineHeight: 1.75,
                      fontWeight: 400,
                      color: 'var(--text-soft)',
                    }}
                  >
                    {v.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
