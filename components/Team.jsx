"use client";

import Image from "next/image";
import { Button } from "../components/ui/button";
import { Calculator, Scale, ShieldCheck, Users, Briefcase } from "lucide-react";
import { useRouter } from "next/navigation";

const teamMembers = [
  {
    name: "Celia",
    role: "Contadora",
    image: "/images/team/celia.jpg",
    icon: <Calculator className="w-5 h-5 text-[#C5A059]" />,
    summary:
      "Acompaña a empresas en organización contable, control financiero y cumplimiento de procesos clave para una operación más clara y ordenada.",
    strengths: [
      "Organización y control contable.",
      "Apoyo en reportes e información financiera.",
      "Seguimiento práctico a procesos administrativos y contables.",
    ],
  },
  {
    name: "Tatiana",
    role: "Abogada",
    image: "/images/team/tatiana.jpg",
    icon: <Scale className="w-5 h-5 text-[#C5A059]" />,
    summary:
      "Brinda acompañamiento jurídico con enfoque preventivo, apoyando a las empresas en contratos, documentación y decisiones con mayor seguridad.",
    strengths: [
      "Soporte jurídico empresarial.",
      "Revisión y estructuración documental.",
      "Prevención de riesgos legales en la operación.",
    ],
  },
];

export default function TeamPage() {
  const router = useRouter();

  return (
    <main className="bg-[#F8F9FA] py-16 sm:py-20 md:py-24" id="team">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        {/* Encabezado */}
        <div className="text-center mb-12 md:mb-16">
          <p className="text-sm sm:text-base font-semibold uppercase tracking-[0.18em] text-[#C5A059] mb-3">
            Nuestro equipo
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1B263B] mb-5 leading-tight">
            Conozca a Celia y Tatiana
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-[#415A77] max-w-3xl mx-auto leading-relaxed">
            Dos profesionales que integran visión contable y jurídica para acompañar empresas con
            cercanía, responsabilidad y criterio.
          </p>
        </div>

        {/* Bloque institucional */}
        <section className="bg-white rounded-3xl shadow-lg border border-[#E7ECF1] p-6 sm:p-8 md:p-10 mb-12 md:mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#F8F9FA] rounded-2xl p-5 border border-[#E7ECF1]">
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm mb-4">
                <Users className="w-5 h-5 text-[#C5A059]" />
              </div>
              <h2 className="text-xl font-bold text-[#1B263B] mb-2">Atención cercana</h2>
              <p className="text-[#415A77] leading-relaxed">
                Un servicio más directo, humano y enfocado en entender la realidad de cada cliente.
              </p>
            </div>

            <div className="bg-[#F8F9FA] rounded-2xl p-5 border border-[#E7ECF1]">
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm mb-4">
                <ShieldCheck className="w-5 h-5 text-[#C5A059]" />
              </div>
              <h2 className="text-xl font-bold text-[#1B263B] mb-2">Trabajo coordinado</h2>
              <p className="text-[#415A77] leading-relaxed">
                La mirada jurídica y contable se complementa para ofrecer soluciones más útiles.
              </p>
            </div>

            <div className="bg-[#F8F9FA] rounded-2xl p-5 border border-[#E7ECF1]">
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm mb-4">
                <Briefcase className="w-5 h-5 text-[#C5A059]" />
              </div>
              <h2 className="text-xl font-bold text-[#1B263B] mb-2">Respaldo profesional</h2>
              <p className="text-[#415A77] leading-relaxed">
                Un proyecto que empieza con seriedad, compromiso y visión de servicio empresarial.
              </p>
            </div>
          </div>
        </section>

        {/* Perfiles */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {teamMembers.map((member, index) => (
            <article
              key={index}
              className="bg-white rounded-3xl shadow-xl border border-[#E7ECF1] overflow-hidden"
            >
              <div className="relative w-full h-[280px] sm:h-[340px] bg-[#F8F9FA]">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F8F9FA] flex items-center justify-center">
                    {member.icon}
                  </div>

                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#1B263B]">
                      {member.name}
                    </h2>
                    <p className="text-[#415A77] font-medium text-base sm:text-lg">
                      {member.role}
                    </p>
                  </div>
                </div>

                <p className="text-[#415A77] text-base sm:text-lg leading-relaxed mb-6">
                  {member.summary}
                </p>

                <div className="border-t border-[#E7ECF1] pt-5">
                  <h3 className="text-lg sm:text-xl font-semibold text-[#1B263B] mb-4">
                    Su aporte al servicio
                  </h3>

                  <div className="space-y-3">
                    {member.strengths.map((item, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <ShieldCheck className="w-5 h-5 text-[#C5A059] mt-0.5 shrink-0" />
                        <p className="text-[#415A77] text-sm sm:text-base leading-relaxed">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* CTA final */}
        <section className="mt-14 md:mt-16">
          <div className="bg-[#1B263B] rounded-3xl px-6 sm:px-8 md:px-12 py-10 md:py-14 text-center text-white shadow-2xl">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 leading-tight">
              Un proyecto profesional con atención cercana
            </h3>

            <p className="text-base sm:text-lg lg:text-xl text-white/90 max-w-3xl mx-auto mb-8 leading-relaxed">
              Si desea conocer cómo Celia y Tatiana pueden apoyar a su empresa desde el área
              contable y jurídica, puede dar el primer paso hoy.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                className="w-full sm:w-auto bg-[#C5A059] hover:bg-[#A48A6F] text-white px-8 py-4 text-base sm:text-lg rounded-full shadow-lg transition-colors duration-300"
                onClick={() => router.push("/contact")}
              >
                Hablar con nosotras
              </Button>

              <Button
                variant="outline"
                className="w-full sm:w-auto border-2 border-white text-white hover:bg-white hover:text-[#1B263B] px-8 py-4 text-base sm:text-lg rounded-full transition-colors duration-300"
                onClick={() => router.push("/services")}
              >
                Ver servicios
              </Button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
