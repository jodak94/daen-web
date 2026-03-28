'use client';

import Image from 'next/image';
import { useState } from 'react';

const links = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Quiénes Somos', href: '#quienes-somos' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Contacto', href: '#contacto' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-white"
      style={{ borderBottom: '1px solid rgba(45,122,39,0.12)', boxShadow: '0 1px 8px rgba(0,0,0,0.06)' }}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-3">
          <Image
            src="/logo.jpg"
            alt="DAEN Lab"
            width={38}
            height={38}
            className="rounded-full object-cover"
          />
          <div className="flex flex-col leading-none gap-0.5">
            <span
              className="font-bold text-[17px]"
              style={{ color: 'var(--green)', fontFamily: 'var(--font-heading, system-ui)', letterSpacing: '-0.01em' }}
            >
              DAEN Lab
            </span>
            <span
              className="text-[10px] tracking-wider"
              style={{ color: 'var(--text-soft)', fontFamily: 'var(--font-body, system-ui)' }}
            >
              Análisis Clínicos
            </span>
          </div>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium transition-colors duration-150"
                style={{ color: 'var(--text-soft)', fontFamily: 'var(--font-body, system-ui)' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--green)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-soft)')}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contacto"
              className="text-sm font-semibold text-white px-4 py-2 rounded-lg transition-colors duration-150"
              style={{ backgroundColor: 'var(--green)', fontFamily: 'var(--font-body, system-ui)' }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--green-dark)')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--green)')}
            >
              Contacto
            </a>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menú"
          style={{ color: 'var(--text)' }}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white px-6 pb-5" style={{ borderTop: '1px solid rgba(45,122,39,0.1)' }}>
          <ul className="flex flex-col gap-4 pt-4">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block text-sm font-medium"
                  style={{ color: 'var(--text-soft)', fontFamily: 'var(--font-body, system-ui)' }}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
