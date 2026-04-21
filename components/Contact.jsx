"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const whatsappNumber = "573027568388";
      const text = `Hola, soy ${name} (${email}). Estoy interesado(a) en recibir orientación sobre sus servicios jurídicos y contables. Mi mensaje es: ${message}`;
      const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
      window.open(url, "_blank");

      setName("");
      setEmail("");
      setMessage("");
      setIsSubmitting(false);
    }, 500);
  };

  return (
    <section className="bg-[#F8F9FA] py-16 md:py-24" id="contact">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-[#1B263B] mb-4">
            Estamos Listas para Atenderte
          </h1>
          <p className="text-xl text-[#415A77] max-w-3xl mx-auto">
            Resuelve tus dudas y recibe orientación jurídica o contable de forma rápida y directa.
            Nuestro canal principal de atención es WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div
            className="flex flex-col space-y-8 p-8 bg-white rounded-2xl shadow-xl border-t-4"
            style={{ borderColor: "#1B263B" }}
          >
            <h2 className="text-3xl font-bold text-[#1B263B] mb-4">
              Información de Contacto
            </h2>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <MapPin className="w-6 h-6 text-[#C5A059] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-[#1B263B]">
                    Ubicación
                  </h3>
                  <p className="text-[#415A77]">
                    Armenia, Quindío, <strong>Colombia</strong>
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Phone className="w-6 h-6 text-[#C5A059] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-[#1B263B]">
                    Llamadas y WhatsApp
                  </h3>
                  <p className="text-[#415A77]">
                    <strong>+57 302 756 8388</strong> (Canal principal de atención)
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Mail className="w-6 h-6 text-[#C5A059] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-[#1B263B]">
                    Correo Electrónico
                  </h3>
                  <p className="text-[#415A77]">contacto@gralianza.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Clock className="w-6 h-6 text-[#C5A059] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-[#1B263B]">
                    Horario de Atención
                  </h3>
                  <p className="text-[#415A77]">
                    Lunes a Viernes: 8:00 am - 5:00 pm
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div
            className="p-8 bg-white rounded-2xl shadow-xl border-t-4"
            style={{ borderColor: "#C5A059" }}
          >
            <h2 className="text-3xl font-bold text-[#1B263B] mb-6">
              Envía un Mensaje Directo
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
              <input
                type="text"
                placeholder="Tu Nombre Completo"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="px-4 py-3 rounded-lg border border-[#415A77] focus:outline-none focus:ring-2 focus:ring-[#C5A059] transition duration-200"
                required
              />
              <input
                type="email"
                placeholder="Tu Correo Electrónico"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="px-4 py-3 rounded-lg border border-[#415A77] focus:outline-none focus:ring-2 focus:ring-[#C5A059] transition duration-200"
                required
              />
              <textarea
                placeholder="Cuéntanos brevemente en qué servicio o tema necesitas orientación."
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="px-4 py-3 rounded-lg border border-[#415A77] focus:outline-none focus:ring-2 focus:ring-[#C5A059] transition duration-200"
                required
              />
              <button
                type="submit"
                className="bg-[#25D366] text-white px-6 py-3 rounded-xl hover:bg-[#128C7E] transition duration-300 font-bold text-lg shadow-md flex items-center justify-center disabled:opacity-70"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span>Enviando...</span>
                ) : (
                  <>
                    <FaWhatsapp className="w-5 h-5 mr-2" />
                    Enviar Mensaje a WhatsApp
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
