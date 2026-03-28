const services = [
  {
    num: '01',
    title: 'Análisis de Sangre',
    description: 'Hemograma completo, recuento de células sanguíneas, fórmula leucocitaria y evaluación del estado hematológico general.',
  },
  {
    num: '02',
    title: 'Bioquímica Clínica',
    description: 'Glucosa, colesterol, triglicéridos, perfil hepático, renal y electrolitos. Evaluación metabólica integral.',
  },
  {
    num: '03',
    title: 'Análisis de Orina',
    description: 'Uroanálisis completo, sedimento urinario, urocultivo y pruebas de función renal.',
  },
  {
    num: '04',
    title: 'Microbiología y Cultivos',
    description: 'Cultivos bacterianos, antibiogramas, identificación de patógenos y diagnóstico de infecciones.',
  },
  {
    num: '05',
    title: 'Hormonas y Marcadores',
    description: 'Panel hormonal (tiroides, reproducción, suprarrenal), marcadores tumorales y proteínas específicas.',
  },
  {
    num: '06',
    title: 'Pruebas Infecciosas',
    description: 'COVID-19, influenza, VIH, hepatitis, dengue, toxoplasmosis y otras patologías infecciosas.',
  },
];

export default function Services() {
  return (
    <section id="servicios" className="py-28" style={{ backgroundColor: 'var(--green-tint)' }}>
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-14">
          <span
            className="inline-block text-xs font-semibold tracking-widest uppercase mb-4"
            style={{ color: 'var(--green)', fontFamily: 'var(--font-body, system-ui)' }}
          >
            Qué Ofrecemos
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-heading, system-ui)',
              fontSize: 'clamp(28px, 3.5vw, 44px)',
              fontWeight: 700,
              lineHeight: 1.15,
              color: 'var(--text)',
              letterSpacing: '-0.02em',
            }}
          >
            Nuestros Servicios
          </h2>
          <p
            className="mt-4 max-w-2xl mx-auto"
            style={{
              fontFamily: 'var(--font-body, system-ui)',
              fontSize: '15px',
              lineHeight: 1.75,
              color: 'var(--text-soft)',
            }}
          >
            Ofrecemos una amplia gama de análisis clínicos con tecnología de punta
            y personal altamente calificado para cada tipo de estudio.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service) => (
            <div key={service.num} className="service-card">
              <div
                className="text-xs font-bold mb-4"
                style={{ color: 'var(--green)', fontFamily: 'var(--font-heading, system-ui)', opacity: 0.6 }}
              >
                {service.num}
              </div>
              <h3
                className="mb-3 font-semibold"
                style={{
                  fontFamily: 'var(--font-heading, system-ui)',
                  fontSize: '18px',
                  color: 'var(--text)',
                }}
              >
                {service.title}
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-body, system-ui)',
                  fontSize: '14px',
                  lineHeight: 1.8,
                  color: 'var(--text-soft)',
                }}
              >
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
