"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "Inicio", href: "/" },
    { name: "Servicios", href: "/services" },
    { name: "Nosotros", href: "/about" },
    { name: "Equipo", href: "/team" },
    { name: "Preguntas Frecuentes", href: "/faq" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-md border-b border-[#E7ECF1]"
            : "bg-white/90 backdrop-blur-sm border-b border-transparent"
        }`}
      >
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex h-20 items-center justify-between gap-4">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center min-w-0 transition-colors duration-300"
            >
              <div className="flex flex-col leading-tight">
                <span className="text-xl sm:text-2xl font-extrabold text-[#1B263B]">
                  GR Alianza
                </span>
                <span className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em] text-[#C5A059]">
                  Jurídico Contable
                </span>
              </div>
            </Link>

            {/* Menú escritorio */}
            <ul className="hidden lg:flex items-center gap-6 xl:gap-8">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#415A77] font-medium text-base hover:text-[#1B263B] transition-colors duration-300 whitespace-nowrap"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* CTA escritorio */}
            <div className="hidden lg:flex items-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-[#1B263B] hover:bg-[#415A77] text-white px-6 py-3 rounded-full shadow-sm hover:shadow-md text-base font-semibold transition-colors duration-300 whitespace-nowrap"
              >
                Contacto
              </Link>
            </div>

            {/* Botón móvil */}
            <button
              type="button"
              aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
              className="lg:hidden inline-flex items-center justify-center rounded-xl p-2 text-[#1B263B] hover:bg-[#F8F9FA] transition-colors duration-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Menú móvil */}
      <div
        className={`fixed top-0 right-0 h-full w-[86%] max-w-sm bg-white z-50 shadow-2xl transform transition-transform duration-300 lg:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 sm:px-6 h-20 border-b border-[#E7ECF1]">
          <div className="flex flex-col leading-tight">
            <span className="text-lg font-extrabold text-[#1B263B]">
              GR Alianza
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#C5A059]">
              Jurídico Contable
            </span>
          </div>

          <button
            type="button"
            aria-label="Cerrar menú"
            className="inline-flex items-center justify-center rounded-xl p-2 text-[#1B263B] hover:bg-[#F8F9FA] transition-colors duration-300"
            onClick={() => setIsMenuOpen(false)}
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="px-5 sm:px-6 py-6 flex flex-col gap-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="text-[#415A77] hover:text-[#1B263B] hover:bg-[#F8F9FA] font-medium text-lg rounded-xl px-3 py-3 transition-colors duration-300"
            >
              {link.name}
            </Link>
          ))}

          <div className="pt-4 mt-4 border-t border-[#E7ECF1]">
            <Link
              href="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="w-full inline-flex items-center justify-center bg-[#1B263B] hover:bg-[#415A77] text-white py-3.5 rounded-xl shadow-sm hover:shadow-md text-base font-semibold transition-colors duration-300"
            >
              Contacto
            </Link>
          </div>
        </div>
      </div>

      {/* Overlay móvil */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </>
  );
}
