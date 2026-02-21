const services = [
  {
    icon: '🩸',
    title: 'Análisis de Sangre',
    description: 'Hemograma completo, recuento de células sanguíneas, fórmula leucocitaria y evaluación del estado hematológico general.',
  },
  {
    icon: '🧪',
    title: 'Bioquímica Clínica',
    description: 'Glucosa, colesterol, triglicéridos, perfil hepático, renal y electrolitos. Evaluación metabólica integral.',
  },
  {
    icon: '💧',
    title: 'Análisis de Orina',
    description: 'Uroanálisis completo, sedimento urinario, urocultivo y pruebas de función renal.',
  },
  {
    icon: '🦠',
    title: 'Microbiología y Cultivos',
    description: 'Cultivos bacterianos, antibiogramas, identificación de patógenos y diagnóstico de infecciones.',
  },
  {
    icon: '🔬',
    title: 'Hormonas y Marcadores',
    description: 'Panel hormonal (tiroides, reproducción, suprarrenal), marcadores tumorales y proteínas específicas.',
  },
  {
    icon: '🏥',
    title: 'Pruebas Infecciosas',
    description: 'COVID-19, influenza, VIH, hepatitis, dengue, toxoplasmosis y otras patologías infecciosas.',
  },
];

export default function Services() {
  return (
    <section id="servicios" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="text-[#2D7A27] font-semibold text-sm uppercase tracking-widest">
            Qué Ofrecemos
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
            Nuestros Servicios
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Ofrecemos una amplia gama de análisis clínicos con tecnología de punta
            y personal altamente calificado para cada tipo de estudio.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 border border-gray-100"
            >
              <span className="text-4xl mb-4 block">{service.icon}</span>
              <h3 className="font-bold text-gray-900 text-lg mb-3">{service.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
