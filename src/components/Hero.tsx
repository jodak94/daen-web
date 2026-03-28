export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ backgroundColor: 'var(--green)' }}
    >
      {/* Decorative circles */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 pointer-events-none hidden lg:block" aria-hidden="true">
        <div
          style={{
            width: '560px',
            height: '560px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255,255,255,0.055)',
            transform: 'translateX(35%)',
            position: 'relative',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: '60px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255,255,255,0.04)',
            }}
          />
        </div>
      </div>
      <div className="absolute bottom-0 left-0 pointer-events-none" aria-hidden="true">
        <div
          style={{
            width: '300px',
            height: '300px',
            borderRadius: '50%',
            border: '1px solid rgba(255,255,255,0.08)',
            transform: 'translate(-50%, 50%)',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto w-full px-6 pt-28 pb-16">

        {/* Badge */}
        <div className="anim-1 mb-7">
          <span
            className="inline-block text-xs font-medium tracking-wide"
            style={{
              backgroundColor: 'rgba(255,255,255,0.18)',
              color: 'rgba(255,255,255,0.92)',
              padding: '6px 16px',
              borderRadius: '100px',
              fontFamily: 'var(--font-body, system-ui)',
            }}
          >
            Laboratorio de Análisis Clínicos
          </span>
        </div>

        {/* Headline */}
        <h1
          className="anim-2 mb-6"
          style={{
            fontFamily: 'var(--font-heading, system-ui)',
            fontSize: 'clamp(46px, 7.5vw, 88px)',
            fontWeight: 800,
            lineHeight: 1.0,
            color: '#ffffff',
            letterSpacing: '-0.02em',
          }}
        >
          Tu salud en<br />
          <span style={{ color: 'rgba(255,255,255,0.72)' }}>buenas manos</span>
        </h1>

        {/* Subtitle */}
        <p
          className="anim-3 max-w-xl mb-10"
          style={{
            fontFamily: 'var(--font-body, system-ui)',
            fontSize: '17px',
            lineHeight: 1.75,
            fontWeight: 300,
            color: 'rgba(255,255,255,0.7)',
          }}
        >
          En DAEN Lab realizamos análisis clínicos con la más alta precisión y tecnología
          de vanguardia. Resultados confiables para el cuidado de tu salud y la de tu familia.
        </p>

        {/* CTAs */}
        <div className="anim-4 flex flex-col sm:flex-row gap-4">
          <a
            href="#contacto"
            className="btn-white"
            style={{ fontFamily: 'var(--font-body, system-ui)' }}
          >
            Contáctanos
          </a>
          <a
            href="#servicios"
            className="btn-outline-white"
            style={{ fontFamily: 'var(--font-body, system-ui)' }}
          >
            Ver servicios
          </a>
        </div>

        {/* Stats strip */}
        <div
          className="anim-5 mt-20 pt-8 grid grid-cols-2 sm:grid-cols-4 gap-8"
          style={{ borderTop: '1px solid rgba(255,255,255,0.18)' }}
        >
          {[
            { value: '+15', label: 'Años de experiencia' },
            { value: '+50K', label: 'Análisis realizados' },
            { value: '5',   label: 'Especialistas' },
            { value: '24h', label: 'Tiempo de respuesta' },
          ].map((stat) => (
            <div key={stat.label}>
              <div
                style={{
                  fontFamily: 'var(--font-heading, system-ui)',
                  fontSize: '44px',
                  fontWeight: 700,
                  color: '#ffffff',
                  lineHeight: 1,
                  marginBottom: '5px',
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-body, system-ui)',
                  fontSize: '12px',
                  color: 'rgba(255,255,255,0.55)',
                  letterSpacing: '0.03em',
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
