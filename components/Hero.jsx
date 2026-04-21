"use client";

import Image from "next/image";
import { Button } from "../components/ui/button";
import { Scale, FileText, Shield, Users, Landmark, Calculator, Building2 } from "lucide-react";
import { useRouter } from "next/navigation";

const featuredServices = [
  {
    icon: <Scale className="w-8 h-8 text-white" />,
    title: "Asesoría Jurídica Empresarial",
    description:
      "Contratos complejos, constitución de sociedades, litigios estratégicos y cumplimiento normativo total.",
    color: "bg-[#C5A059]",
  },
  {
    icon: <FileText className="w-8 h-8 text-white" />,
    title: "Contabilidad Corporativa",
    description:
      "Estados financieros auditables, planeación tributaria avanzada, DIAN y facturación electrónica certificada.",
    color: "bg-[#1B263B]",
  },
  {
    icon: <Shield className="w-8 h-8 text-white" />,
    title: "Gestión Legal Corporativa",
    description:
      "Secretaría jurídica completa, compliance internacional, representación legal y gestión integral de riesgos.",
    color: "bg-[#415A77]",
  },
];

export default function HomeContent() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-[#F8F9FA] overflow-x-hidden">
      {/* 1. HERO */}
      <section
        id="hero"
        className="relative bg-[#F8F9FA] pt-20 pb-14 sm:pb-16 md:pt-28 md:pb-24"
      >
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Texto */}
            <div className="text-center lg:text-left">
              <p className="text-[#C5A059] font-semibold uppercase tracking-[0.18em] text-xs sm:text-sm mb-4">
                Asesoría jurídica y contable
              </p>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#1B263B] leading-tight mb-5">
                GR Alianza Jurídico Contable
              </h1>

              <p className="text-lg sm:text-xl lg:text-2xl text-[#415A77] font-medium mb-5 max-w-2xl mx-auto lg:mx-0">
                Protegemos su empresa, ordenamos su operación y fortalecemos su crecimiento.
              </p>

              <p className="text-sm sm:text-base lg:text-lg text-[#415A77] leading-relaxed mb-8 max-w-2xl mx-auto lg:mx-0">
                Integramos asesoría legal, contable y corporativa para que su organización tome
                decisiones con seguridad, cumpla la normativa y optimice sus recursos.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button
                  className="w-full sm:w-auto bg-[#1B263B] hover:bg-[#415A77] text-white px-8 py-3 text-base sm:text-lg rounded-full shadow-md hover:shadow-lg transition-colors duration-300"
                  onClick={() => router.push("/contact")}
                >
                  Solicitar asesoría
                </Button>

                <Button
                  variant="outline"
                  className="w-full sm:w-auto border-2 border-[#C5A059] text-[#1B263B] hover:bg-[#C5A059] hover:text-white px-8 py-3 text-base sm:text-lg rounded-full transition-colors duration-300"
                  onClick={() => router.push("/services")}
                >
                  Ver servicios
                </Button>
              </div>

              {/* Indicadores */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10 pt-8 border-t border-[#D9E0E8] text-center lg:text-left">
                <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E7ECF1]">
                  <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#1B263B]">
                    Integral
                  </p>
                  <p className="text-sm text-[#415A77]">Jurídico + contable</p>
                </div>
                <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E7ECF1]">
                  <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#1B263B]">
                    Preventivo
                  </p>
                  <p className="text-sm text-[#415A77]">Menos riesgos</p>
                </div>
                <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E7ECF1]">
                  <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#1B263B]">
                    Estratégico
                  </p>
                  <p className="text-sm text-[#415A77]">Mejor decisión</p>
                </div>
              </div>
            </div>

            {/* Imagen */}
            <div>
              <div className="relative w-full h-[260px] sm:h-[360px] lg:h-[500px] rounded-3xl overflow-hidden shadow-xl border border-[#E5E7EB] bg-[#F8F9FA]">
                <Image
                  src="/images/hero-legal.png"
                  alt="GR Alianza Jurídico Contable - asesoría empresarial"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain p-8" 
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DIFERENCIADOR */}
      <section
        id="filosofia"
        className="py-16 sm:py-20 md:py-24 lg:py-28 bg-gradient-to-b from-white to-[#F8F9FA]"
      >
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
          <div className="bg-white border border-[#415A77]/20 border-l-4 sm:border-l-8 p-6 sm:p-8 lg:p-12 rounded-3xl shadow-xl">
            <div className="text-center mb-10 sm:mb-12 lg:mb-16">
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1B263B] mb-4 sm:mb-6">
                Su Ventaja Competitiva
              </h3>
              <p className="text-base sm:text-lg lg:text-xl text-[#415A77] max-w-3xl mx-auto leading-relaxed">
                Tres pilares que diferencian a GR Alianza de la competencia tradicional.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
              <div>
                <div className="p-5 sm:p-6 lg:p-8 bg-gradient-to-r from-[#F8F9FA] to-white rounded-2xl border border-[#C5A059]/30">
                  <p className="text-lg sm:text-xl lg:text-2xl font-semibold text-[#1B263B] mb-6 leading-relaxed">
                    Somos su <strong>socio estratégico integral</strong>, no solo proveedores de
                    servicios. Mientras la competencia ofrece soluciones aisladas, nosotros creamos{" "}
                    <strong>estrategias empresariales completas</strong> que protegen su patrimonio
                    y maximizan su rentabilidad.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 pt-6 border-t border-[#415A77]/30">
                    <div className="text-center p-3 sm:p-4">
                      <div className="text-xl sm:text-2xl font-bold text-[#1B263B] mb-2">24/7</div>
                      <div className="text-sm sm:text-base text-[#415A77]">Respuesta</div>
                    </div>
                    <div className="text-center p-3 sm:p-4">
                      <div className="text-xl sm:text-2xl font-bold text-[#1B263B] mb-2">100%</div>
                      <div className="text-sm sm:text-base text-[#415A77]">Cumplimiento</div>
                    </div>
                    <div className="text-center p-3 sm:p-4">
                      <div className="text-xl sm:text-2xl font-bold text-[#C5A059] mb-2">-25%</div>
                      <div className="text-sm sm:text-base text-[#415A77]">Ahorro Fiscal</div>
                    </div>
                  </div>
                </div>
              </div>

              <ul className="space-y-5 sm:space-y-6 text-base sm:text-lg">
                <li className="flex items-start">
                  <span className="text-[#C5A059] font-black text-2xl sm:text-3xl mr-4">✓</span>
                  <div>
                    <strong className="text-[#1B263B] block font-semibold text-lg sm:text-xl mb-1">
                      Asesoría 360° Integrada
                    </strong>
                    <span className="text-[#415A77]">
                      Jurídico, contable y financiero coordinados para resultados exponenciales.
                    </span>
                  </div>
                </li>

                <li className="flex items-start">
                  <span className="text-[#C5A059] font-black text-2xl sm:text-3xl mr-4">✓</span>
                  <div>
                    <strong className="text-[#1B263B] block font-semibold text-lg sm:text-xl mb-1">
                      Prevención Proactiva
                    </strong>
                    <span className="text-[#415A77]">
                      Auditorías predictivas y estrategias que anticipan problemas regulatorios.
                    </span>
                  </div>
                </li>

                <li className="flex items-start">
                  <span className="text-[#C5A059] font-black text-2xl sm:text-3xl mr-4">✓</span>
                  <div>
                    <strong className="text-[#1B263B] block font-semibold text-lg sm:text-xl mb-1">
                      Optimización Legal
                    </strong>
                    <span className="text-[#415A77]">
                      Estructuras societarias y fiscales diseñadas para maximizar rentabilidad.
                    </span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="text-center mt-10 sm:mt-12 lg:mt-16">
              <Button
                variant="link"
                className="text-[#1B263B] hover:text-[#415A77] font-bold text-lg sm:text-xl p-0 bg-transparent border-none shadow-none"
                onClick={() => router.push("/about")}
              >
                Descubra cómo trabajamos
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICIOS */}
      <section id="servicios" className="py-16 sm:py-20 md:py-24 lg:py-28 bg-[#F8F9FA]">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="text-center mb-12 sm:mb-16 lg:mb-20">
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1B263B] mb-4 sm:mb-6">
              Especialistas en sus 3 Pilares Críticos
            </h3>
            <p className="text-base sm:text-xl lg:text-2xl text-[#415A77] max-w-4xl mx-auto leading-relaxed">
              Cada servicio está diseñado para empresas reales con necesidades complejas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8 mb-12 sm:mb-16">
            {featuredServices.map((service, index) => (
              <div
                key={index}
                className="h-full rounded-3xl overflow-hidden transition-shadow duration-300 hover:shadow-2xl"
              >
                <div className={`p-6 sm:p-8 h-full rounded-3xl shadow-xl ${service.color}`}>
                  <div className="p-4 bg-white/20 rounded-2xl inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 mb-6 mx-auto shadow-md">
                    {service.icon}
                  </div>

                  <h4 className="text-xl sm:text-2xl font-bold text-white mb-4 text-center">
                    {service.title}
                  </h4>

                  <p className="text-white/90 text-center leading-relaxed text-sm sm:text-base mb-6">
                    {service.description}
                  </p>

                  <div className="text-center p-4 bg-white rounded-2xl shadow-sm border border-[#415A77]/20">
                    <p className="text-sm text-[#415A77] mb-2">Servicio más solicitado:</p>
                    <p className="font-semibold text-[#1B263B]">
                      {index === 0
                        ? "Constitución SAS"
                        : index === 1
                          ? "Planeación Tributaria"
                          : "Compliance Internacional"}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button
              className="w-full sm:w-auto bg-[#1B263B] hover:bg-[#415A77] text-white px-8 sm:px-12 py-4 sm:py-5 text-base sm:text-xl rounded-full shadow-md hover:shadow-lg font-bold transition-colors duration-300"
              onClick={() => router.push("/services")}
              size="lg"
            >
              Catálogo Completo de Servicios
            </Button>
          </div>
        </div>
      </section>

      {/* 4. CÓMO TRABAJAMOS */}
      <section id="proceso" className="py-16 sm:py-20 md:py-24 lg:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="text-center mb-12 sm:mb-14 lg:mb-16">
            <p className="text-[#C5A059] font-semibold uppercase tracking-[0.18em] text-xs sm:text-sm mb-4">
              Nuestro proceso
            </p>
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1B263B] mb-4 sm:mb-6">
              Así trabajamos con su empresa
            </h3>
            <p className="text-base sm:text-lg lg:text-xl text-[#415A77] max-w-3xl mx-auto leading-relaxed">
              Un acompañamiento claro, estratégico y enfocado en resultados desde el primer
              contacto.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8 mb-12 sm:mb-16">
            <div className="bg-[#F8F9FA] rounded-3xl p-6 sm:p-8 shadow-md border-t-4 border-[#C5A059] hover:shadow-lg transition-shadow duration-300">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#1B263B] text-white flex items-center justify-center mb-6">
                <Users className="w-7 h-7 sm:w-8 sm:h-8" />
              </div>
              <span className="text-xs sm:text-sm font-bold text-[#C5A059] tracking-wider">
                PASO 01
              </span>
              <h4 className="text-xl sm:text-2xl font-bold text-[#1B263B] mt-2 mb-4">
                Diagnóstico Inicial
              </h4>
              <p className="text-[#415A77] leading-relaxed text-sm sm:text-base">
                Escuchamos su necesidad, revisamos su contexto empresarial y detectamos riesgos,
                vacíos y oportunidades de mejora.
              </p>
            </div>

            <div className="bg-[#F8F9FA] rounded-3xl p-6 sm:p-8 shadow-md border-t-4 border-[#C5A059] hover:shadow-lg transition-shadow duration-300">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#415A77] text-white flex items-center justify-center mb-6">
                <Landmark className="w-7 h-7 sm:w-8 sm:h-8" />
              </div>
              <span className="text-xs sm:text-sm font-bold text-[#C5A059] tracking-wider">
                PASO 02
              </span>
              <h4 className="text-xl sm:text-2xl font-bold text-[#1B263B] mt-2 mb-4">
                Estrategia Legal
              </h4>
              <p className="text-[#415A77] leading-relaxed text-sm sm:text-base">
                Diseñamos una hoja de ruta jurídica alineada con la estructura, operación y
                objetivos de su empresa.
              </p>
            </div>

            <div className="bg-[#F8F9FA] rounded-3xl p-6 sm:p-8 shadow-md border-t-4 border-[#C5A059] hover:shadow-lg transition-shadow duration-300">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#C5A059] text-white flex items-center justify-center mb-6">
                <Calculator className="w-7 h-7 sm:w-8 sm:h-8" />
              </div>
              <span className="text-xs sm:text-sm font-bold text-[#C5A059] tracking-wider">
                PASO 03
              </span>
              <h4 className="text-xl sm:text-2xl font-bold text-[#1B263B] mt-2 mb-4">
                Orden Contable y Fiscal
              </h4>
              <p className="text-[#415A77] leading-relaxed text-sm sm:text-base">
                Organizamos la información financiera, fortalecemos el cumplimiento y optimizamos
                la carga tributaria dentro del marco legal.
              </p>
            </div>

            <div className="bg-[#F8F9FA] rounded-3xl p-6 sm:p-8 shadow-md border-t-4 border-[#C5A059] hover:shadow-lg transition-shadow duration-300">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#1B263B] text-white flex items-center justify-center mb-6">
                <Building2 className="w-7 h-7 sm:w-8 sm:h-8" />
              </div>
              <span className="text-xs sm:text-sm font-bold text-[#C5A059] tracking-wider">
                PASO 04
              </span>
              <h4 className="text-xl sm:text-2xl font-bold text-[#1B263B] mt-2 mb-4">
                Seguimiento Permanente
              </h4>
              <p className="text-[#415A77] leading-relaxed text-sm sm:text-base">
                Acompañamos su operación para prevenir contingencias, actualizar procesos y
                sostener decisiones seguras en el tiempo.
              </p>
            </div>
          </div>

          <div className="bg-[#1B263B] rounded-3xl p-6 sm:p-10 md:p-12 lg:p-14 text-center text-white shadow-xl">
            <h4 className="text-2xl sm:text-3xl lg:text-4xl font-black mb-4">
              Empiece con una revisión estratégica
            </h4>
            <p className="text-base sm:text-lg md:text-xl text-white/90 max-w-3xl mx-auto mb-8 leading-relaxed">
              Evaluamos el estado jurídico y contable de su empresa para definir prioridades,
              corregir riesgos y establecer un plan de acción claro.
            </p>
            <Button
              className="w-full sm:w-auto bg-[#C5A059] hover:bg-[#A48A6F] text-white font-bold px-8 sm:px-10 py-4 text-base sm:text-xl rounded-full shadow-md hover:shadow-lg transition-colors duration-300"
              onClick={() => router.push("/contact")}
            >
              Solicitar diagnóstico empresarial
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
