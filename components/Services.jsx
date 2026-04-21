"use client";

import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import {
  Scale,
  FileText,
  Building2,
  Calculator,
  ShieldCheck,
  Landmark,
} from "lucide-react";
import { useRouter } from "next/navigation";

const serviceGroups = [
  {
    id: "juridico",
    categoryTitle: "Servicios Jurídicos Corporativos",
    icon: <Scale className="w-10 h-10 text-[#C5A059]" />,
    badge: "ÁREA JURÍDICA",
    description:
      "Acompañamos a su empresa en la toma de decisiones legales, la prevención de contingencias y la estructuración de relaciones comerciales seguras.",
    services: [
      {
        title: "Constitución y Reformas Societarias",
        detail:
          "Creación de sociedades, reformas estatutarias, actas, asambleas y actualización de estructura corporativa.",
        icon: <Building2 className="w-5 h-5 text-[#C5A059]" />,
      },
      {
        title: "Contratos y Negociación Empresarial",
        detail:
          "Elaboración, revisión y ajuste de contratos civiles, comerciales y laborales con enfoque preventivo.",
        icon: <FileText className="w-5 h-5 text-[#C5A059]" />,
      },
      {
        title: "Compliance y Gestión de Riesgos",
        detail:
          "Revisión normativa, políticas internas, acompañamiento en cumplimiento y fortalecimiento del control corporativo.",
        icon: <ShieldCheck className="w-5 h-5 text-[#C5A059]" />,
      },
      {
        title: "Representación y Soporte Legal",
        detail:
          "Acompañamiento jurídico permanente para consultas empresariales, actuaciones administrativas y soporte estratégico.",
        icon: <Landmark className="w-5 h-5 text-[#C5A059]" />,
      },
    ],
  },
  {
    id: "contable",
    categoryTitle: "Servicios Contables y Tributarios",
    icon: <Calculator className="w-10 h-10 text-[#1B263B]" />,
    badge: "ÁREA CONTABLE",
    description:
      "Fortalecemos la operación financiera de su empresa con procesos contables confiables, cumplimiento tributario y visión estratégica para crecer con orden.",
    services: [
      {
        title: "Contabilidad Corporativa",
        detail:
          "Registro, control y presentación de información financiera con enfoque técnico, oportuno y confiable.",
        icon: <FileText className="w-5 h-5 text-[#C5A059]" />,
      },
      {
        title: "Planeación Tributaria",
        detail:
          "Estrategias legales para optimizar la carga fiscal, anticipar obligaciones y proteger la rentabilidad del negocio.",
        icon: <Calculator className="w-5 h-5 text-[#C5A059]" />,
      },
      {
        title: "Facturación Electrónica y Soporte DIAN",
        detail:
          "Implementación, revisión y acompañamiento en procesos de facturación electrónica y cumplimiento documental.",
        icon: <ShieldCheck className="w-5 h-5 text-[#C5A059]" />,
      },
      {
        title: "Estados Financieros y Reportes",
        detail:
          "Preparación de informes clave para toma de decisiones, seguimiento gerencial y cumplimiento de obligaciones formales.",
        icon: <Building2 className="w-5 h-5 text-[#C5A059]" />,
      },
    ],
  },
];

export default function ServicesPage() {
  const router = useRouter();

  const goToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="services-page" className="bg-[#F8F9FA] py-16 sm:py-20 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        {/* Encabezado */}
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <p className="text-sm sm:text-base font-semibold tracking-[0.18em] text-[#C5A059] uppercase mb-3">
            Portafolio de servicios
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1B263B] mb-5 leading-tight">
            Soluciones Jurídicas y Contables para Empresas
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-[#415A77] max-w-3xl mx-auto leading-relaxed">
            Reunimos acompañamiento legal, contable y corporativo en una sola firma para que su
            empresa opere con seguridad, orden y visión estratégica.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <Button
              className="w-full sm:w-auto bg-[#1B263B] hover:bg-[#415A77] text-white px-8 py-3 rounded-full shadow-md transition-colors duration-300"
              onClick={() => router.push("/contact")}
            >
              Solicitar asesoría
            </Button>

            <Button
              variant="outline"
              className="w-full sm:w-auto border-2 border-[#C5A059] text-[#1B263B] hover:bg-[#C5A059] hover:text-white px-8 py-3 rounded-full transition-colors duration-300"
              onClick={() => goToSection("areas-servicio")}
            >
              Explorar áreas
            </Button>
          </div>
        </div>

        {/* Resumen de áreas */}
        <div
          id="areas-servicio"
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-14 sm:mb-16 md:mb-20"
        >
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg border border-[#E7ECF1]">
            <div className="flex items-start gap-4 mb-5">
              <div className="w-16 h-16 rounded-2xl bg-[#F8F9FA] flex items-center justify-center shrink-0">
                <Scale className="w-8 h-8 text-[#C5A059]" />
              </div>
              <div>
                <p className="text-sm font-semibold tracking-[0.16em] text-[#C5A059] uppercase mb-2">
                  Jurídico
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#1B263B]">
                  Protección legal empresarial
                </h2>
              </div>
            </div>

            <p className="text-[#415A77] text-base sm:text-lg leading-relaxed mb-6">
              Diseñamos estructuras jurídicas sólidas para contratos, sociedades, cumplimiento y
              decisiones corporativas de alto impacto.
            </p>

            <Button
              variant="outline"
              className="border-2 border-[#1B263B] text-[#1B263B] hover:bg-[#1B263B] hover:text-white rounded-full px-6 py-3 transition-colors duration-300"
              onClick={() => goToSection("juridico")}
            >
              Ver servicios jurídicos
            </Button>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg border border-[#E7ECF1]">
            <div className="flex items-start gap-4 mb-5">
              <div className="w-16 h-16 rounded-2xl bg-[#F8F9FA] flex items-center justify-center shrink-0">
                <Calculator className="w-8 h-8 text-[#1B263B]" />
              </div>
              <div>
                <p className="text-sm font-semibold tracking-[0.16em] text-[#C5A059] uppercase mb-2">
                  Contable
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#1B263B]">
                  Orden financiero y tributario
                </h2>
              </div>
            </div>

            <p className="text-[#415A77] text-base sm:text-lg leading-relaxed mb-6">
              Fortalecemos la contabilidad, los reportes y la planeación tributaria para que su
              empresa cumpla y crezca con mayor control.
            </p>

            <Button
              variant="outline"
              className="border-2 border-[#1B263B] text-[#1B263B] hover:bg-[#1B263B] hover:text-white rounded-full px-6 py-3 transition-colors duration-300"
              onClick={() => goToSection("contable")}
            >
              Ver servicios contables
            </Button>
          </div>
        </div>

        {/* Detalle por categorías */}
        <div className="space-y-10 sm:space-y-12 md:space-y-16">
          {serviceGroups.map((category, catIndex) => (
            <div
              key={catIndex}
              id={category.id}
              className="bg-white p-6 sm:p-8 md:p-10 rounded-3xl shadow-xl border-t-4 border-[#C5A059]"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-5 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-[#F8F9FA] flex items-center justify-center shrink-0">
                  {category.icon}
                </div>

                <div>
                  <p className="text-sm font-semibold tracking-[0.16em] text-[#C5A059] uppercase mb-2">
                    {category.badge}
                  </p>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1B263B] leading-tight">
                    {category.categoryTitle}
                  </h2>
                </div>
              </div>

              <p className="text-base sm:text-lg text-[#415A77] mb-8 max-w-4xl leading-relaxed">
                {category.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                {category.services.map((service, svcIndex) => (
                  <Card
                    key={svcIndex}
                    className="h-full p-5 sm:p-6 border border-[#E7ECF1] rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 bg-[#FCFCFD]"
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <div className="mt-0.5 shrink-0">{service.icon}</div>
                      <h4 className="text-lg sm:text-xl font-semibold text-[#1B263B] leading-snug">
                        {service.title}
                      </h4>
                    </div>

                    <p className="text-[#415A77] text-sm sm:text-base leading-relaxed">
                      {service.detail}
                    </p>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA final */}
        <div className="mt-16 sm:mt-20 md:mt-24">
          <div className="bg-[#1B263B] rounded-3xl px-6 sm:px-8 md:px-12 py-10 md:py-14 text-center text-white shadow-2xl">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 leading-tight">
              ¿No sabe cuál servicio necesita su empresa?
            </h3>

            <p className="text-base sm:text-lg lg:text-xl text-white/90 max-w-3xl mx-auto mb-8 leading-relaxed">
              Realizamos una revisión inicial para identificar prioridades jurídicas, contables y
              tributarias, y proponer una ruta de trabajo clara.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                className="w-full sm:w-auto bg-[#C5A059] hover:bg-[#A48A6F] text-white px-8 py-4 text-base sm:text-lg rounded-full shadow-lg transition-colors duration-300"
                onClick={() => router.push("/contact")}
              >
                Solicitar diagnóstico empresarial
              </Button>

              <Button
                variant="outline"
                className="w-full sm:w-auto border-2 border-white text-white hover:bg-white hover:text-[#1B263B] px-8 py-4 text-base sm:text-lg rounded-full transition-colors duration-300"
                onClick={() => router.push("/about")}
              >
                Conocer más sobre la firma
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
