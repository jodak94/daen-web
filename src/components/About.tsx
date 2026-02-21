const values = [
  {
    icon: '🔬',
    title: 'Precisión',
    description: 'Utilizamos equipos de última generación y protocolos rigurosos para garantizar resultados exactos.',
  },
  {
    icon: '🤝',
    title: 'Confianza',
    description: 'Más de una década construyendo relaciones sólidas con pacientes, médicos y clínicas de la región.',
  },
  {
    icon: '⚡',
    title: 'Rapidez',
    description: 'Entregamos resultados en el menor tiempo posible, sin comprometer la calidad del análisis.',
  },
];

export default function About() {
  return (
    <section id="quienes-somos" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <span className="text-[#2D7A27] font-semibold text-sm uppercase tracking-widest">
              Quiénes Somos
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-6">
              Décadas de experiencia al servicio de tu salud
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              DAEN Lab nació con la misión de brindar servicios de diagnóstico clínico de alta
              calidad, accesibles y oportunos. Desde nuestros inicios, hemos atendido a miles
              de pacientes con el compromiso de ofrecer resultados precisos que apoyen las
              decisiones médicas.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Contamos con profesionales certificados en bioquímica, microbiología y diagnóstico
              molecular, respaldados por tecnología de vanguardia y un sistema de calidad
              alineado con estándares internacionales.
            </p>

            <div className="mt-8 p-5 bg-[#E8F5E9] rounded-xl border-l-4 border-[#2D7A27]">
              <p className="text-[#1E5A1B] font-semibold italic">
                "Nuestra visión es ser el laboratorio de referencia en la región, distinguido
                por la excelencia científica y el trato humano a cada paciente."
              </p>
            </div>
          </div>

          {/* Values */}
          <div className="flex flex-col gap-6">
            {values.map((v) => (
              <div key={v.title} className="flex gap-5 p-5 rounded-xl bg-gray-50 hover:bg-[#E8F5E9] transition-colors">
                <span className="text-3xl flex-shrink-0">{v.icon}</span>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-1">{v.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{v.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
