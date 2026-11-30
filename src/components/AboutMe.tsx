import { motion } from "motion/react";
import { Award, ExternalLink, User } from "lucide-react";

export default function AboutMe() {
  const verifiedProfileUrl = "https://www.skills.google/public_profiles/ea29b179-baea-4d1e-bb3a-f12e88eab01b";

  return (
    <section 
      id="sobre-mi" 
      className="relative w-full bg-[#FFFDFB] border-t border-[#E8E2D8] py-16 sm:py-20 lg:py-32 px-4 sm:px-6 lg:px-12 z-20 overflow-hidden"
    >
      <div className="max-w-[1520px] mx-auto">
        
        {/* Encabezado */}
        <div className="flex items-center gap-2 mb-3">
          <User className="w-4 h-4 text-brand-primary" />
          <span className="text-xs font-onest font-semibold uppercase tracking-[0.2em] text-neutral-500">
            04 // LIDERAZGO &amp; RESPALDO
          </span>
        </div>
        
        <h2 className="font-onest text-3xl sm:text-4xl lg:text-5xl text-black font-extrabold tracking-tight mb-16">
          Detrás de Avanza Ya
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Lado Izquierdo: Biografía Profesional */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            <div className="space-y-4">
              <span className="text-sm font-onest font-semibold uppercase tracking-widest text-brand-primary">
                Lucas Avenente &bull; Gestor de Proyectos
              </span>
              
              <h3 className="text-2xl sm:text-3xl font-onest font-bold text-black leading-snug">
                Creando sistemas donde la tecnología y el factor humano potencian los resultados.
              </h3>
            </div>

            <p className="text-base sm:text-lg text-neutral-700 font-onest leading-relaxed">
              Soy <strong className="text-black font-bold">Lucas Avenente</strong>. Desde hace años trabajo de manera independiente como Gestor de Proyectos, ayudando a personas, comercios y organizaciones a crear sistemas donde la tecnología y el factor humano potencien los resultados.
            </p>

            <p className="text-base sm:text-lg text-neutral-700 font-onest leading-relaxed">
              Combino mi experiencia en <span className="text-black font-semibold">marketing, coaching comercial y producción de contenidos</span> con la potencia de la <span className="text-black font-semibold">Inteligencia Artificial generativa</span>, siempre bajo una misma premisa irrenunciable: <span className="text-brand-primary font-bold">que las herramientas trabajen para vos, y no al revés</span>.
            </p>

            {/* Tres pilares clave */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[#E8E2D8] font-onest">
              <div className="p-5 rounded-2xl bg-[#FEE8D2]/40 border border-[#E8E2D8]">
                <p className="text-xs font-onest font-bold uppercase tracking-widest text-brand-primary mb-1">01. Enfoque</p>
                <p className="text-sm font-bold text-black">Sistemas Reales</p>
                <p className="text-xs text-neutral-600 mt-1">Sin atajos ni fórmulas mágicas.</p>
              </div>

              <div className="p-5 rounded-2xl bg-[#FEE8D2]/40 border border-[#E8E2D8]">
                <p className="text-xs font-onest font-bold uppercase tracking-widest text-brand-primary mb-1">02. Capacidad</p>
                <p className="text-sm font-bold text-black">Gestión Integral</p>
                <p className="text-xs text-neutral-600 mt-1">Estrategia, operación y equipo.</p>
              </div>

              <div className="p-5 rounded-2xl bg-[#FEE8D2]/40 border border-[#E8E2D8]">
                <p className="text-xs font-onest font-bold uppercase tracking-widest text-brand-primary mb-1">03. Respaldo</p>
                <p className="text-sm font-bold text-black">Certificación Activa</p>
                <p className="text-xs text-neutral-600 mt-1">Capacitación oficial continua.</p>
              </div>
            </div>
          </div>

          {/* Lado Derecho: Bloque destacado — Formación continua verificada */}
          <div className="lg:col-span-5">
            <motion.div 
              className="rounded-3xl p-6 sm:p-8 lg:p-10 bg-black text-white border border-neutral-800 relative overflow-hidden shadow-2xl"
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.3 }}
            >
              {/* Decorative radial glow */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-brand-primary/30 to-brand-cream/10 rounded-full filter blur-3xl pointer-events-none"></div>

              {/* Header de la tarjeta de certificación */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-8 pb-6 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 p-0.5 shadow-lg">
                    <div className="w-full h-full bg-black rounded-[14px] flex items-center justify-center">
                      <Award className="w-6 h-6 text-brand-primary" />
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] font-onest font-bold uppercase tracking-widest text-brand-primary block">
                      Acreditación Oficial
                    </span>
                    <span className="text-xs font-semibold text-neutral-300 font-onest">
                      Formación Continua Verificada
                    </span>
                  </div>
                </div>

                <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[10px] font-onest font-bold text-emerald-400 tracking-wider uppercase">
                  VERIFIED
                </span>
              </div>

              {/* Título de la credencial */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">🏆</span>
                  <h4 className="text-xl sm:text-2xl font-onest font-bold text-white uppercase tracking-tight">
                    Google Cloud Skills
                  </h4>
                </div>
                <p className="text-sm font-onest font-semibold text-brand-primary uppercase tracking-wider">
                  Diamond League Member
                </p>
              </div>

              <p className="text-sm text-neutral-300 font-onest leading-relaxed mb-8">
                Capacitación oficial y permanentemente actualizada en{" "}
                <span className="text-white font-medium">Inteligencia Artificial Generativa</span>,{" "}
                <span className="text-white font-medium">IA Responsable</span>,{" "}
                <span className="text-white font-medium">Transformación Digital</span> y{" "}
                <span className="text-white font-medium">Seguridad en la Nube</span>.
              </p>

              {/* Botón Verificado al perfil público */}
              <a 
                href={verifiedProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full font-onest text-xs font-bold uppercase tracking-wider text-white bg-brand-primary hover:bg-[#e55c00] transition-all transform hover:scale-[1.02] shadow-[0_4px_20px_rgba(255,103,1,0.4)]"
              >
                <span>Ver perfil público verificado en Google Skills</span>
                <ExternalLink className="w-4 h-4 stroke-[2.5]" />
              </a>

              {/* Sub-nota de verificación */}
              <p className="text-center text-[10px] font-onest text-neutral-400 tracking-wider uppercase mt-4">
                ID: ea29b179-baea-4d1e-bb3a-f12e88eab01b
              </p>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
