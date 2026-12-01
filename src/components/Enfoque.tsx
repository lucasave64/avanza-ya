import { motion } from "motion/react";
import { Users, Cpu, CheckCircle2, Sparkles, Sliders } from "lucide-react";

export default function Enfoque() {
  return (
    <section 
      id="enfoque"
      className="relative bg-gradient-to-b from-[#FEE8D2] via-[#FFFDFB] to-[#FFFDFB] border-t border-[#E8E2D8] py-24 lg:py-32 px-6 lg:px-12 z-20"
      data-purpose="concept-vision-section"
    >
      <div className="max-w-[1520px] mx-auto">
        
        {/* 1. Fila Superior: Título Técnico vs. Cita Editorial Manifiesto con Video Sutil de Fondo */}
        <div 
          id="vision" 
          className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start p-6 sm:p-10 lg:p-14 rounded-3xl border border-[#E8E2D8] bg-[#FFF8F0]/20 backdrop-blur-[2px] shadow-sm overflow-hidden mb-16"
        >
          {/* Video cinemático de fondo */}
          <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
            <video 
              src="https://res.cloudinary.com/dq9lqahdf/video/upload/v1795525279/Promo_videos_sitio_web_2027_uyc33x.mp4"
              className="w-full h-full object-cover object-center transform scale-105"
              autoPlay
              loop
              muted
              playsInline
            />
          </div>
          
          {/* Columna Izquierda: Label técnico "Concept vision" */}
          <div className="lg:col-span-4 relative z-10" data-purpose="vision-label">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 bg-brand-primary rounded-full animate-pulse"></span>
              <span className="text-xs font-onest uppercase tracking-[0.2em] font-semibold text-white [text-shadow:0_1px_6px_rgba(0,0,0,0.9)]">
                ABOUT PROJECT // 01 SISTEMAS DIGITALES
              </span>
            </div>
            <h2 className="font-onest text-3xl lg:text-4xl text-white font-bold tracking-tight [text-shadow:0_2px_10px_rgba(0,0,0,0.9)]">
              Concept vision
            </h2>
            <p className="text-sm text-white mt-3 max-w-sm font-onest font-medium leading-relaxed [text-shadow:0_1px_6px_rgba(0,0,0,0.9)]">
              Sistemas diseñados a medida donde las personas lideran y la tecnología potencia cada paso.
            </p>
          </div>

          {/* Columna Derecha: Manifiesto Editorial de Gran Escala */}
          <div className="lg:col-span-8 relative z-10" data-purpose="vision-quote">
            <blockquote className="text-2xl sm:text-3xl lg:text-4xl font-normal leading-[1.4] text-white font-onest [text-shadow:0_2px_10px_rgba(0,0,0,0.9)]">
              <span className="text-brand-primary font-michroma mr-1 text-3xl">“</span>
              Avanza Ya es el espacio donde diseñamos{" "}
              <span className="text-white font-semibold underline decoration-brand-primary/50 underline-offset-8">
                sistemas a medida
              </span>{" "}
              que integran el criterio de las personas, gestión estratégica e{" "}
              <span className="text-white font-semibold border-b-2 border-brand-primary/40 pb-0.5">
                IA como herramienta
              </span>{" "}
              para potenciar proyectos reales.
              <span className="text-brand-primary font-michroma ml-1 text-3xl">”</span>
            </blockquote>

            {/* Ficha de Autor / Liderazgo */}
            <div className="mt-10 flex items-center gap-4 pt-6 border-t border-[#E8E2D8]/80">
              <div>
                <p className="text-sm font-bold text-white tracking-wide font-onest [text-shadow:0_1px_6px_rgba(0,0,0,0.9)]">
                  Lucas Avenente
                </p>
                <p className="text-xs text-brand-primary font-onest font-semibold tracking-wider uppercase [text-shadow:0_1px_6px_rgba(0,0,0,0.9)]">
                  Gestor de Proyectos &bull; Dirección Estratégica
                </p>
                <p className="text-[11px] text-white/80 font-onest tracking-widest uppercase [text-shadow:0_1px_6px_rgba(0,0,0,0.9)]">
                  AVANZA YA GLOBAL LABS
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* 2. El Enfoque Central: ¿Qué es un verdadero sistema? (Personas + Tecnología) */}
        <div className="relative py-16 border-b border-[#E8E2D8] overflow-hidden rounded-3xl">

          {/* Video de fondo */}
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            src="https://res.cloudinary.com/dq9lqahdf/video/upload/v1795712107/Chica_sosteniendo_guitarra_103120f7_djqezm.mp4"
          />

          {/* Contenido sobre el video */}
          <div className="relative z-10 max-w-4xl mx-auto">

            {/* Header */}
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 border border-[#E8E2D8] text-brand-primary text-[10px] font-onest font-semibold uppercase tracking-widest mb-3 shadow-sm">
                <Sliders className="w-3 h-3" />
                <span>Metodología Operativa</span>
              </div>
              <h3
                className="text-2xl sm:text-3xl font-onest font-bold text-white tracking-tight mb-4"
                style={{ textShadow: '0 2px 8px rgba(0,0,0,0.85), 0 1px 2px rgba(0,0,0,0.9)' }}
              >
                ¿Qué es un verdadero sistema?
              </h3>
              <p
                className="text-sm sm:text-base text-white font-onest leading-relaxed max-w-2xl mx-auto"
                style={{ textShadow: '0 1px 6px rgba(0,0,0,0.8)' }}
              >
                Un sistema no es un software complejo ni una automatización que nadie entiende. Un verdadero sistema es la{" "}
                <span className="font-bold text-white" style={{ textShadow: '0 1px 6px rgba(0,0,0,0.8)' }}>articulación natural entre personas y tecnología</span>.
              </p>
            </div>

            {/* Dos Pilares — grilla centrada con ancho controlado */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-3xl mx-auto">

              {/* Pilar 1: Personas */}
              <motion.div
                className="rounded-2xl p-4 border border-white/60 bg-white/75 sm:bg-white/40 backdrop-blur-sm shadow-sm transition-all duration-300 relative group overflow-hidden"
                whileHover={{ y: -3 }}
              >
                <div className="w-8 h-8 rounded-lg bg-brand-cream/80 border border-brand-primary/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <Users className="w-4 h-4 text-brand-primary" />
                </div>

                <span className="text-[9px] font-onest font-semibold uppercase tracking-widest text-brand-primary">Pilar 01 // Sentido Humano</span>
                <h4 className="text-base font-onest font-bold text-black tracking-tight mt-1 mb-2">
                  Las personas ponen el criterio
                </h4>

                <p className="text-xs text-neutral-700 font-onest leading-relaxed mb-3">
                  La visión, el corazón, la empatía, la ética y la toma de decisiones complejas. Sin criterio humano, las herramientas más avanzadas no tienen dirección.
                </p>

                <div className="space-y-1.5 pt-2.5 border-t border-[#E8E2D8]/60 font-onest text-[11px] text-neutral-600">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3 h-3 text-brand-primary shrink-0" />
                    <span>Definición clara de objetivos y prioridades</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3 h-3 text-brand-primary shrink-0" />
                    <span>Relaciones genuinas con clientes y comunidad</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3 h-3 text-brand-primary shrink-0" />
                    <span>Intuición creativa y liderazgo estratégico</span>
                  </div>
                </div>
              </motion.div>

              {/* Pilar 2: Tecnología */}
              <motion.div
                className="rounded-2xl p-4 border border-white/60 bg-white/75 sm:bg-white/40 backdrop-blur-sm shadow-sm transition-all duration-300 relative group overflow-hidden"
                whileHover={{ y: -3 }}
              >
                <div className="w-8 h-8 rounded-lg bg-neutral-100/80 border border-neutral-300/60 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <Cpu className="w-4 h-4 text-black" />
                </div>

                <span className="text-[9px] font-onest font-semibold uppercase tracking-widest text-neutral-600">Pilar 02 // Potencia Operativa</span>
                <h4 className="text-base font-onest font-bold text-black tracking-tight mt-1 mb-2">
                  La tecnología pone la fuerza
                </h4>

                <p className="text-xs text-neutral-700 font-onest leading-relaxed mb-3">
                  La velocidad, el orden matemático, la automatización de lo repetitivo y la inteligencia artificial para acelerar procesos y liberar el tiempo productivo.
                </p>

                <div className="space-y-1.5 pt-2.5 border-t border-[#E8E2D8]/60 font-onest text-[11px] text-neutral-600">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3 h-3 text-black shrink-0" />
                    <span>Eliminación de cuellos de botella y tareas mecánicas</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3 h-3 text-black shrink-0" />
                    <span>Modelos de IA generativa aplicados al día a día</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3 h-3 text-black shrink-0" />
                    <span>Procesos escalables sin desgaste ni improvisación</span>
                  </div>
                </div>
              </motion.div>

            </div>

            {/* Declaración de Cierre */}
            <div className="mt-8 p-5 rounded-2xl bg-white/70 backdrop-blur-sm border border-white/60 max-w-3xl mx-auto flex items-start gap-3 shadow-sm">
              <Sparkles className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
              <p className="text-sm text-neutral-800 font-onest leading-relaxed">
                <strong className="text-black font-bold">Como Gestor de Proyectos</strong>, mi trabajo es diseñar ese engranaje a tu medida. No te vendo tecnología para que te adaptes a ella; creo el sistema que tu equipo o tu proyecto necesitan para que las herramientas trabajen para ustedes, y no al revés.
              </p>
            </div>

          </div>

        </div>


      </div>
    </section>
  );
}
