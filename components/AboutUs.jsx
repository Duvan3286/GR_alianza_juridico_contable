"use client";

import Image from "next/image";
import { Button } from "../components/ui/button";
import {
  Building2,
  Users,
  ShieldCheck,
  Target,
  TrendingUp,
  Scale,
} from "lucide-react";
import { useRouter } from "next/navigation";

const pillars = [
  {
    icon: <Scale className="w-6 h-6 text-[#C5A059]" />,
    title: "Enfoque integral",
    description:
      "Unimos visión jurídica, contable y corporativa para ofrecer soluciones coordinadas y más útiles para la empresa.",
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-[#C5A059]" />,
    title: "Prevención y control",
    description:
      "Trabajamos para anticipar riesgos, fortalecer el cumplimiento y dar mayor seguridad a la operación empresarial.",
  },
  {
    icon: <Users className="w-6 h-6 text-[#C5A059]" />,
    title: "Acompañamiento cercano",
    description:
      "Mantenemos una relación clara, estratégica y orientada a decisiones prácticas para cada cliente.",
  },
];

const values = [
  {
    icon: <Target className="w-6 h-6 text-[#C5A059]" />,
    title: "Misión",
    description:
      "Acompañar a empresas con soluciones jurídicas y contables confiables, que fortalezcan su operación, reduzcan riesgos y mejoren su capacidad de crecimiento.",
  },
  {
    icon: <TrendingUp className="w-6 h-6 text-[#1B263B]" />,
    title: "Visión",
    description:
      "Ser una firma reconocida por integrar estrategia legal, orden financiero y criterio corporativo en un solo aliado empresarial.",
  },
  {
    icon: <Building2 className="w-6 h-6 text-[#415A77]" />,
    title: "Valores",
    description:
      "Ética, claridad, responsabilidad, criterio técnico y compromiso con relaciones empresariales duraderas.",
  },
];

export default function AboutUsPage() {
  const router = useRouter();

  return (
    <main className="bg-[#F8F9FA]">
      {/* 1. INTRODUCCIÓN */}
      <section className="bg-white py-16 sm:py-20 md:py-24" id="intro-about">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="text-center mb-12 md:mb-16">
            <p className="text-sm sm:text-base font-semibold uppercase tracking-[0.18em] text-[#C5A059] mb-3">
              Sobre nosotros
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1B263B] mb-5 leading-tight">
              Conozca a GR Alianza Jurídico Contable
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-[#415A77] max-w-3xl mx-auto leading-relaxed">
              Somos una firma orientada a brindar respaldo jurídico, orden contable y visión
              estratégica para empresas que necesitan operar con mayor seguridad y mejor estructura.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Imagen */}
            <div className="relative w-full h-[280px] sm:h-[360px] lg:h-[480px] rounded-3xl overflow-hidden shadow-xl border border-[#E7ECF1] bg-white">
              <Image
                src="/images/about/legal.png"
                alt="GR Alianza Jurídico Contable"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>

            {/* Texto */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1B263B] mb-5">
                Una firma que integra criterio legal y financiero
              </h2>

              <p className="text-[#415A77] text-base sm:text-lg leading-relaxed mb-5">
                En GR Alianza entendemos que una empresa no necesita respuestas aisladas, sino
                decisiones coherentes entre su realidad jurídica, contable y corporativa.
              </p>

              <p className="text-[#415A77] text-base sm:text-lg leading-relaxed mb-8">
                Por eso trabajamos con un enfoque práctico: proteger la operación, mejorar el
                cumplimiento, ordenar la información financiera y apoyar a la dirección en sus
                decisiones más importantes.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <div className="bg-[#F8F9FA] rounded-2xl p-4 border border-[#E7ECF1]">
                  <p className="text-xl sm:text-2xl font-bold text-[#1B263B]">Jurídico</p>
                  <p className="text-sm text-[#415A77]">Protección y soporte</p>
                </div>
                <div className="bg-[#F8F9FA] rounded-2xl p-4 border border-[#E7ECF1]">
                  <p className="text-xl sm:text-2xl font-bold text-[#1B263B]">Contable</p>
                  <p className="text-sm text-[#415A77]">Orden y control</p>
                </div>
                <div className="bg-[#F8F9FA] rounded-2xl p-4 border border-[#E7ECF1]">
                  <p className="text-xl sm:text-2xl font-bold text-[#1B263B]">Estratégico</p>
                  <p className="text-sm text-[#415A77]">Mejor decisión</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  className="w-full sm:w-auto bg-[#1B263B] hover:bg-[#415A77] text-white px-8 py-3 rounded-full shadow-md transition-colors duration-300"
                  onClick={() => router.push("/services")}
                >
                  Ver servicios
                </Button>

                <Button
                  variant="outline"
                  className="w-full sm:w-auto border-2 border-[#C5A059] text-[#1B263B] hover:bg-[#C5A059] hover:text-white px-8 py-3 rounded-full transition-colors duration-300"
                  onClick={() => router.push("/contact")}
                >
                  Hablar con nosotros
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PILARES */}
      <section id="pilares" className="py-16 sm:py-20 md:py-24 bg-[#F8F9FA]">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B263B] mb-4">
              Nuestra forma de trabajar
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-[#415A77] max-w-3xl mx-auto leading-relaxed">
              Construimos relaciones empresariales basadas en claridad, criterio técnico y enfoque
              preventivo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {pillars.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-6 sm:p-8 shadow-md hover:shadow-lg transition-shadow duration-300 border-t-4 border-[#C5A059]"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#F8F9FA] flex items-center justify-center mb-5">
                  {item.icon}
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[#1B263B] mb-3">
                  {item.title}
                </h3>

                <p className="text-[#415A77] text-sm sm:text-base leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. MISIÓN, VISIÓN Y VALORES */}
      <section id="mvv" className="py-16 sm:py-20 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B263B] mb-4">
              Misión, visión y valores
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-[#415A77] max-w-3xl mx-auto leading-relaxed">
              Nuestra identidad se apoya en el servicio responsable, la confianza y una visión
              empresarial de largo plazo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {values.map((item, index) => (
              <div
                key={index}
                className="bg-[#F8F9FA] rounded-3xl p-6 sm:p-8 shadow-md border border-[#E7ECF1]"
              >
                <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center mb-5 shadow-sm">
                  {item.icon}
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[#1B263B] mb-3">
                  {item.title}
                </h3>

                <p className="text-[#415A77] text-sm sm:text-base leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CTA FINAL */}
      <section id="cta-about" className="py-16 sm:py-20 md:py-24 bg-[#F8F9FA]">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          <div className="bg-[#1B263B] rounded-3xl px-6 sm:px-8 md:px-12 py-10 md:py-14 text-center text-white shadow-2xl">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 leading-tight">
              Un aliado para empresas que necesitan orden y respaldo
            </h2>

            <p className="text-base sm:text-lg lg:text-xl text-white/90 max-w-3xl mx-auto mb-8 leading-relaxed">
              Si busca acompañamiento jurídico y contable con visión práctica, podemos ayudarle a
              identificar prioridades y definir una ruta de trabajo clara.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                className="w-full sm:w-auto bg-[#C5A059] hover:bg-[#A48A6F] text-white px-8 py-4 text-base sm:text-lg rounded-full shadow-lg transition-colors duration-300"
                onClick={() => router.push("/contact")}
              >
                Solicitar orientación
              </Button>

              <Button
                variant="outline"
                className="w-full sm:w-auto border-2 border-white text-white hover:bg-white hover:text-[#1B263B] px-8 py-4 text-base sm:text-lg rounded-full transition-colors duration-300"
                onClick={() => router.push("/services")}
              >
                Explorar servicios
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
