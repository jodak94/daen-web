export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <h3 className="text-white font-bold text-xl mb-3">DAEN Lab</h3>
            <p className="text-sm leading-relaxed text-gray-400">
              Laboratorio de análisis clínicos comprometido con la precisión, la confianza
              y el cuidado de tu salud.
            </p>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contacto</h4>
            <ul className="flex flex-col gap-2 text-sm text-gray-400">
              <li>📍 Teniente Rivas 111214, Ñemby</li>
              <li>📞 +595 (972) 73 53 40</li>
              <li>✉️ contacto@daen.com.py</li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-white font-semibold mb-4">Horarios de Atención</h4>
            <ul className="flex flex-col gap-2 text-sm text-gray-400">
              <li>Lunes a Viernes: 07:00 – 17:00</li>
              <li>Sábados: 07:00 – 12:00</li>
              <li>Domingos y feriados: Cerrado</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-gray-500">
          <p>© {year} DAEN Lab · Todos los derechos reservados.</p>
          <p>Hecho con cuidado para tu salud</p>
        </div>
      </div>
    </footer>
  );
}
