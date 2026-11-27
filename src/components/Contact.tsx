import { useState, type FormEvent } from "react";
import { MessageSquare, Mail, MapPin, Send, ArrowUpRight, Sparkles, CheckCircle, Instagram, Linkedin, Facebook } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const defaultWhatsappMessage = encodeURIComponent(
    "Hola Lucas! Tengo un proyecto en marcha y me gustaría ver qué herramientas y procesos nos convienen implementar con Avanza Ya."
  );
  const whatsappUrl = `https://api.whatsapp.com/send?text=${defaultWhatsappMessage}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.message.trim()) return;

    // Generar enlace dinámico con los datos del formulario
    const composedMessage = encodeURIComponent(
      `Hola Lucas! Mi nombre es ${formData.name} (${formData.contact}).\n\nMensaje:\n${formData.message}`
    );
    
    // Abrir WhatsApp con el mensaje estructurado
    window.open(`https://api.whatsapp.com/send?text=${composedMessage}`, "_blank");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 6000);
  };

  return (
    <section 
      id="contacto" 
      className="relative bg-[#FFFDFB] border-t border-[#E8E2D8] py-24 lg:py-32 px-6 lg:px-12 z-20 overflow-hidden"
    >
      <div className="max-w-[1520px] mx-auto relative z-10">
        
        {/* Encabezado */}
        <div className="max-w-4xl mb-16">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-brand-primary" />
            <span className="text-xs font-onest font-semibold uppercase tracking-[0.2em] text-neutral-500">
              05 // INICIAR CONVERSACIÓN
            </span>
          </div>

          <h2 className="font-onest text-3xl sm:text-4xl lg:text-5xl text-black font-extrabold tracking-tight mb-6 leading-tight">
            ¿Tenés un proyecto en marcha o querés que diseñemos un sistema que funcione?
          </h2>

          <p className="text-base sm:text-lg text-neutral-700 font-onest leading-relaxed max-w-2xl">
            Contame en qué etapa estás y vemos juntos qué herramientas y procesos te convienen hoy,{" "}
            <span className="text-black font-bold">sin vueltas ni soluciones enlatadas</span>.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Lado Izquierdo: Vías Directas de Contacto */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            
            {/* Tarjeta WhatsApp */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="luxury-card rounded-3xl p-6 sm:p-8 flex items-center justify-between group transition-all"
            >
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <MessageSquare className="w-7 h-7 text-emerald-600" />
                </div>
                <div>
                  <span className="text-[10px] font-onest font-bold uppercase tracking-widest text-emerald-600 block mb-0.5">
                    Respuesta Rápida
                  </span>
                  <p className="text-lg font-onest font-bold text-black tracking-tight">
                    WhatsApp Directo
                  </p>
                  <p className="text-xs text-neutral-600 font-onest mt-1">
                    Charlemos directamente sobre tu idea
                  </p>
                </div>
              </div>

              <div className="w-10 h-10 rounded-full bg-neutral-100 border border-[#E8E2D8] flex items-center justify-center group-hover:bg-brand-primary group-hover:text-white transition-colors shrink-0">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </a>

            {/* Tarjeta Email */}
            <a
              href="mailto:lucasave64@gmail.com?subject=Consulta%20desde%20Avanza%20Ya"
              className="luxury-card rounded-3xl p-6 sm:p-8 flex items-center justify-between group transition-all"
            >
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-[#FEE8D2]/60 border border-brand-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Mail className="w-7 h-7 text-brand-primary" />
                </div>
                <div>
                  <span className="text-[10px] font-onest font-bold uppercase tracking-widest text-brand-primary block mb-0.5">
                    Correo Electrónico
                  </span>
                  <p className="text-base sm:text-lg font-onest font-bold text-black tracking-tight">
                    lucasave64@gmail.com
                  </p>
                  <p className="text-xs text-neutral-600 font-onest mt-1">
                    Para propuestas detalladas o documentos
                  </p>
                </div>
              </div>

              <div className="w-10 h-10 rounded-full bg-neutral-100 border border-[#E8E2D8] flex items-center justify-center group-hover:bg-brand-primary group-hover:text-white transition-colors shrink-0">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </a>

            {/* Tarjeta Ubicación */}
            <div className="luxury-card rounded-3xl p-6 sm:p-8 flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-neutral-100 border border-[#E8E2D8] flex items-center justify-center shrink-0">
                <MapPin className="w-7 h-7 text-neutral-700" />
              </div>
              <div>
                <span className="text-[10px] font-onest font-bold uppercase tracking-widest text-neutral-500 block mb-0.5">
                  Base Operativa &bull; Modalidad
                </span>
                <p className="text-base font-onest font-bold text-black tracking-tight">
                  Córdoba, Argentina
                </p>
                <p className="text-xs text-neutral-600 font-onest mt-1">
                  Trabajo presencial y remoto para todo el mundo.
                </p>
              </div>
            </div>

            {/* Tarjeta Redes Sociales */}
            <div className="luxury-card rounded-3xl p-6 sm:p-8">
              <span className="text-[10px] font-onest font-bold uppercase tracking-widest text-neutral-500 block mb-4">
                Seguinos en redes
              </span>
              <div className="flex items-center gap-3">
                <a
                  href="https://www.instagram.com/avanzayacba/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram @avanzayacba"
                  title="Instagram · @avanzayacba"
                  className="w-12 h-12 rounded-full border border-[#E8E2D8] bg-white flex items-center justify-center text-neutral-600 hover:text-brand-primary hover:border-brand-primary transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/lucas-avenente-06a18211/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn de Lucas Avenente"
                  title="LinkedIn · Lucas Avenente"
                  className="w-12 h-12 rounded-full border border-[#E8E2D8] bg-white flex items-center justify-center text-neutral-600 hover:text-brand-primary hover:border-brand-primary transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=61581096805867"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook de Avanza Ya"
                  title="Facebook · Avanza Ya"
                  className="w-12 h-12 rounded-full border border-[#E8E2D8] bg-white flex items-center justify-center text-neutral-600 hover:text-brand-primary hover:border-brand-primary transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>

          </div>

          {/* Lado Derecho: Formulario Rápido de Contacto */}
          <div className="lg:col-span-7">
            <div className="luxury-card rounded-3xl p-8 sm:p-12 shadow-sm">
              <h3 className="text-xl font-onest font-bold text-black tracking-tight mb-2">
                Envía tu consulta directa
              </h3>
              <p className="text-sm text-neutral-600 font-onest mb-8">
                Completá los campos y te responderé a la brevedad con una devolución personalizada.
              </p>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center animate-in fade-in duration-300">
                  <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                  <h4 className="text-lg font-onest font-bold text-black">¡Mensaje preparado!</h4>
                  <p className="text-sm text-neutral-700 font-onest mt-2">
                    Se abrió tu aplicación de mensajería para enviarlo con un solo toque.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-xs font-onest font-bold uppercase tracking-widest text-neutral-600 mb-2">
                      Nombre o Empresa
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ej. Lucas García / Proyecto X"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-5 py-4 rounded-2xl bg-[#F9F7F4] border border-[#E8E2D8] text-black placeholder-neutral-400 focus:outline-none focus:border-brand-primary transition font-onest text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-onest font-bold uppercase tracking-widest text-neutral-600 mb-2">
                      Teléfono o Correo de Contacto
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ej. +54 9 351... o tu@email.com"
                      value={formData.contact}
                      onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                      className="w-full px-5 py-4 rounded-2xl bg-[#F9F7F4] border border-[#E8E2D8] text-black placeholder-neutral-400 focus:outline-none focus:border-brand-primary transition font-onest text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-onest font-bold uppercase tracking-widest text-neutral-600 mb-2">
                      ¿En qué consiste tu proyecto o necesidad?
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Contame en pocas líneas qué desafío tenés hoy o qué te gustaría ordenar/automatizar..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-5 py-4 rounded-2xl bg-[#F9F7F4] border border-[#E8E2D8] text-black placeholder-neutral-400 focus:outline-none focus:border-brand-primary transition font-onest text-sm resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full font-onest text-sm font-bold uppercase tracking-wider text-white bg-brand-primary hover:bg-[#e55c00] transition-all transform hover:scale-[1.01] shadow-[0_6px_20px_rgba(255,103,1,0.35)] cursor-pointer"
                  >
                    <span>Enviar consulta directa</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
