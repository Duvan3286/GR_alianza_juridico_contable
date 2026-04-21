"use client";

import Link from "next/link";
import {
    MapPin,
    Phone,
    Mail,
    Instagram,
    Linkedin,
    MessageSquare,
} from "lucide-react";

export default function Footer() {
    const navLinks = [
        { name: "Inicio", href: "/" },
        { name: "Servicios", href: "/services" },
        { name: "Nosotros", href: "/about" },
        { name: "Equipo", href: "/team" },
        { name: "Preguntas Frecuentes", href: "/faq" },
        { name: "Contacto", href: "/contact" },
    ];

    const serviceLinks = [
        { name: "Servicios Jurídicos", href: "/services#juridico" },
        { name: "Servicios Contables", href: "/services#contable" },
        { name: "Diagnóstico Empresarial", href: "/contact" },
    ];

    const legalLinks = [
        { name: "Aviso Legal", href: "/legal-notice" },
        { name: "Política de Privacidad", href: "/privacy-policy" },
    ];

    const socialLinks = [
        {
            icon: MessageSquare,
            href: "https://wa.me/573027568388",
            label: "WhatsApp",
        },
        {
            icon: Linkedin,
            href: "#",
            label: "LinkedIn",
        },
        {
            icon: Instagram,
            href: "#",
            label: "Instagram",
        },
    ];

    return (
        <footer className="bg-[#1B263B] text-[#F8F9FA]">
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 pt-14 pb-8 sm:pt-16 sm:pb-10">
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-10 lg:gap-12 pb-12 border-b border-white/10">
                    {/* Marca */}
                    <div className="xl:pr-6">
                        <Link href="/" className="inline-block mb-4">
                            <div className="flex flex-col leading-tight">
                                <span className="text-2xl sm:text-3xl font-extrabold text-white">
                                    GR Alianza
                                </span>
                                <span className="text-xs uppercase tracking-[0.22em] text-[#C5A059] font-medium mt-1">
                                    Jurídico Contable
                                </span>
                            </div>
                        </Link>

                        <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-sm">
                            Acompañamiento jurídico, contable y corporativo para empresas que buscan operar con
                            seguridad, orden y visión estratégica.
                        </p>

                        <div className="flex gap-3 mt-6">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    aria-label={social.label}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#C5A059] flex items-center justify-center transition-colors duration-300"
                                >
                                    <social.icon className="w-5 h-5 text-white" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Navegación */}
                    <div>
                        <h3 className="text-lg font-bold text-white mb-5">Navegación</h3>
                        <ul className="space-y-3">
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-white/80 hover:text-[#C5A059] transition-colors duration-300 text-sm sm:text-base"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Servicios */}
                    <div>
                        <h3 className="text-lg font-bold text-white mb-5">Servicios</h3>
                        <ul className="space-y-3">
                            {serviceLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-white/80 hover:text-[#C5A059] transition-colors duration-300 text-sm sm:text-base"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contacto */}
                    <div>
                        <h3 className="text-lg font-bold text-white mb-5">Contacto</h3>

                        <div className="space-y-4 text-sm sm:text-base text-white/80">


                            <div className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-[#C5A059] shrink-0" />
                                <a
                                    href="tel:+573027568388"
                                    className="text-white/80 hover:text-[#C5A059] transition-colors duration-300">
                                    +57 302 756 8388
                                </a>
                            </div>

                            <div className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-[#C5A059] shrink-0" />
                                <a
                                    href="mailto:contacto@gralianza.com"
                                    className="text-white/80 hover:text-[#C5A059] transition-colors duration-300 break-all"
                                >
                                    contacto@gralianza.com
                                </a>
                            </div>

                            <div className="pt-3">
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center justify-center bg-[#C5A059] hover:bg-[#A48A6F] text-white px-6 py-3 rounded-full font-semibold transition-colors duration-300"
                                >
                                    Ir a contacto
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Barra inferior */}
                <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-xs sm:text-sm text-white/60 text-center md:text-left">
                        &copy; {new Date().getFullYear()} GR Alianza Jurídico Contable. Todos los derechos
                        reservados.
                    </p>


                </div>
            </div>
        </footer>
    );
}
