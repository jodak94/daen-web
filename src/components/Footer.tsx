export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ backgroundColor: 'var(--green-darker)' }}>
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-10">

          {/* Brand */}
          <div>
            <h3
              className="font-bold text-xl mb-3"
              style={{ color: '#ffffff', fontFamily: 'var(--font-heading, system-ui)' }}
            >
              DAEN Lab
            </h3>
            <p
              className="text-sm leading-relaxed"
              style={{ color: 'rgba(255,255,255,0.45)', fontFamily: 'var(--font-body, system-ui)' }}
            >
              Laboratorio de análisis clínicos comprometido con la precisión, la confianza
              y el cuidado de tu salud.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="font-semibold text-sm mb-4"
              style={{ color: 'var(--green-light)', fontFamily: 'var(--font-body, system-ui)' }}
            >
              Contacto
            </h4>
            <ul className="flex flex-col gap-2 text-sm" style={{ color: 'rgba(255,255,255,0.45)', fontFamily: 'var(--font-body, system-ui)' }}>
              <li>Teniente Rivas 111214, Ñemby</li>
              <li>+595 (972) 73 53 40</li>
              <li>contacto@daen.com.py</li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4
              className="font-semibold text-sm mb-4"
              style={{ color: 'var(--green-light)', fontFamily: 'var(--font-body, system-ui)' }}
            >
              Horarios de Atención
            </h4>
            <ul className="flex flex-col gap-2 text-sm" style={{ color: 'rgba(255,255,255,0.45)', fontFamily: 'var(--font-body, system-ui)' }}>
              <li>Lunes a Viernes: 07:00 – 17:00</li>
              <li>Sábados: 07:00 – 12:00</li>
              <li>Domingos y feriados: Cerrado</li>
            </ul>
          </div>
        </div>

        <div
          className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs"
          style={{ borderTop: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.28)', fontFamily: 'var(--font-body, system-ui)' }}
        >
          <p>© {year} DAEN Lab · Todos los derechos reservados.</p>
          <p>Hecho con cuidado para tu salud</p>
        </div>
      </div>
    </footer>
  );
}
