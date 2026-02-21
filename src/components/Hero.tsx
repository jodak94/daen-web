export default function Hero() {
  return (
    <section
      id="inicio"
      className="min-h-screen flex items-center justify-center bg-[#E8F5E9] pt-20"
    >
      <div className="max-w-4xl mx-auto px-6 text-center">
        <span className="inline-block bg-[#2D7A27] text-white text-sm font-semibold px-4 py-1.5 rounded-full mb-6 tracking-wide">
          Laboratorio de Análisis Clínicos
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
          Tu salud en{' '}
          <span className="text-[#2D7A27]">buenas manos</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          En DAEN Lab realizamos análisis clínicos con la más alta precisión y tecnología
          de vanguardia. Resultados confiables para el cuidado de tu salud y la de tu familia.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contacto"
            className="bg-[#2D7A27] hover:bg-[#1E5A1B] text-white font-semibold px-8 py-4 rounded-lg transition-colors text-lg"
          >
            Contáctanos
          </a>
          <a
            href="#servicios"
            className="border-2 border-[#2D7A27] text-[#2D7A27] hover:bg-[#2D7A27] hover:text-white font-semibold px-8 py-4 rounded-lg transition-colors text-lg"
          >
            Ver servicios
          </a>
        </div>
      </div>
    </section>
  );
}
