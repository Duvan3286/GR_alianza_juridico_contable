"use client";

import { useState } from "react";
import { ChevronDown, MessageSquare, Scale, Calculator, ShieldCheck } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useRouter } from "next/navigation";

const faqCategories = [
  {
    title: "Preguntas generales",
    icon: <ShieldCheck className="w-6 h-6 text-[#C5A059]" />,
    questions: [
      {
        question: "¿Qué tipo de servicios ofrece GR Alianza?",
        answer:
          "Ofrecemos acompañamiento en temas jurídicos y contables para empresas y personas que necesitan orientación clara, orden y respaldo profesional.",
      },
      {
        question: "¿Atienden de manera virtual?",
        answer:
          "Sí. La atención puede iniciarse de forma virtual, especialmente a través de WhatsApp, para resolver dudas iniciales y orientar cada caso.",
      },
      {
        question: "¿Cómo sé si necesito apoyo jurídico o contable?",
        answer:
          "Si no estás seguro, puedes escribirnos y revisar tu necesidad con nosotras. Según el caso, te orientaremos hacia el servicio más adecuado.",
      },
    ],
  },
  {
    title: "Servicios jurídicos",
    icon: <Scale className="w-6 h-6 text-[#C5A059]" />,
    questions: [
      {
        question: "¿En qué temas jurídicos pueden orientarme?",
        answer:
          "Podemos orientar procesos relacionados con documentación, contratos, prevención de riesgos legales, soporte empresarial y otras necesidades jurídicas según el caso.",
      },
      {
        question: "¿Pueden revisar contratos o documentos?",
        answer:
          "Sí. Podemos apoyar la revisión y estructuración de documentos para brindar mayor claridad y seguridad antes de tomar decisiones.",
      },
      {
        question: "¿Atienden consultas para empresas pequeñas o negocios que están empezando?",
        answer:
          "Sí. El acompañamiento está pensado también para emprendimientos y negocios en etapa inicial que necesitan orden y respaldo desde el comienzo.",
      },
    ],
  },
  {
    title: "Servicios contables",
    icon: <Calculator className="w-6 h-6 text-[#C5A059]" />,
    questions: [
      {
        question: "¿Pueden ayudarme con organización contable?",
        answer:
          "Sí. Podemos orientarte en procesos de organización, control y seguimiento contable para que tu información financiera esté más clara.",
      },
      {
        question: "¿Apoyan a negocios que apenas están empezando?",
        answer:
          "Sí. Parte del enfoque es ayudar a construir bases ordenadas desde el inicio para evitar desorden administrativo y financiero más adelante.",
      },
      {
        question: "¿También brindan apoyo en temas administrativos?",
        answer:
          "Sí. Dependiendo de la necesidad, podemos acompañar procesos relacionados con organización documental, seguimiento y apoyo administrativo-contable.",
      },
    ],
  },
  {
    title: "Contacto y atención",
    icon: <MessageSquare className="w-6 h-6 text-[#C5A059]" />,
    questions: [
      {
        question: "¿Cuál es el canal más rápido para contactarlas?",
        answer:
          "El canal principal y más rápido es WhatsApp, donde puedes enviar tu consulta inicial y recibir orientación.",
      },
      {
        question: "¿Necesito agendar para hacer una primera consulta?",
        answer:
          "No siempre. Puedes escribir primero por WhatsApp y desde allí se define la mejor forma de atención según tu necesidad.",
      },
      {
        question: "¿Puedo escribir aunque todavía no tenga claro mi caso?",
        answer:
          "Sí. Puedes escribir con una descripción breve de tu situación y te ayudaremos a entender qué tipo de apoyo podrías necesitar.",
      },
    ],
  },
];

export default function FAQPage() {
  const router = useRouter();
  const [openItem, setOpenItem] = useState("0-0");

  const toggleItem = (key) => {
    setOpenItem((prev) => (prev === key ? null : key));
  };

  return (
    <main className="bg-[#F8F9FA] py-16 sm:py-20 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        {/* Encabezado */}
        <div className="text-center mb-12 md:mb-16">
          <p className="text-sm sm:text-base font-semibold uppercase tracking-[0.18em] text-[#C5A059] mb-3">
            Preguntas frecuentes
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1B263B] mb-5 leading-tight">
            Resolvemos las dudas más comunes
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-[#415A77] max-w-3xl mx-auto leading-relaxed">
            Aquí encontrarás respuestas claras sobre nuestros servicios, la forma de atención y el
            canal de contacto más recomendado.
          </p>
        </div>

        {/* Categorías FAQ */}
        <div className="space-y-8">
          {faqCategories.map((category, categoryIndex) => (
            <section
              key={categoryIndex}
              className="bg-white rounded-3xl shadow-lg border border-[#E7ECF1] overflow-hidden"
            >
              <div className="px-6 sm:px-8 py-6 border-b border-[#E7ECF1] bg-[#FCFCFD]">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#F8F9FA] flex items-center justify-center shrink-0">
                    {category.icon}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#1B263B]">
                    {category.title}
                  </h2>
                </div>
              </div>

              <div className="divide-y divide-[#E7ECF1]">
                {category.questions.map((item, itemIndex) => {
                  const key = `${categoryIndex}-${itemIndex}`;
                  const isOpen = openItem === key;

                  return (
                    <div key={key} className="px-6 sm:px-8 py-2">
                      <button
                        type="button"
                        onClick={() => toggleItem(key)}
                        className="w-full flex items-center justify-between gap-4 text-left py-5"
                      >
                        <span className="text-lg sm:text-xl font-semibold text-[#1B263B]">
                          {item.question}
                        </span>

                        <ChevronDown
                          className={`w-5 h-5 text-[#C5A059] shrink-0 transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="pb-5">
                          <p className="text-[#415A77] text-base sm:text-lg leading-relaxed pr-2">
                            {item.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        {/* CTA final */}
        <section className="mt-14 md:mt-16">
          <div className="bg-[#1B263B] rounded-3xl px-6 sm:px-8 md:px-12 py-10 md:py-14 text-center text-white shadow-2xl">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 leading-tight">
              ¿No encontraste tu respuesta?
            </h3>

            <p className="text-base sm:text-lg lg:text-xl text-white/90 max-w-3xl mx-auto mb-8 leading-relaxed">
              Escríbenos por WhatsApp y cuéntanos brevemente tu caso. Te orientaremos sobre el
              servicio más adecuado.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                type="button"
                onClick={() =>
                  window.open(
                    "https://wa.me/573027568388?text=Hola,%20vi%20la%20secci%C3%B3n%20de%20preguntas%20frecuentes%20y%20quisiera%20hacer%20una%20consulta.",
                    "_blank"
                  )
                }
                className="w-full sm:w-auto inline-flex items-center justify-center bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 text-base sm:text-lg rounded-full shadow-lg transition-colors duration-300 font-semibold"
              >
                <FaWhatsapp className="w-5 h-5 mr-2" />
                Escribir por WhatsApp
              </button>

              <button
                type="button"
                onClick={() => router.push("/services")}
                className="w-full sm:w-auto inline-flex items-center justify-center border-2 border-white text-white hover:bg-white hover:text-[#1B263B] px-8 py-4 text-base sm:text-lg rounded-full transition-colors duration-300 font-semibold"
              >
                Ver servicios
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
