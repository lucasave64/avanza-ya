import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Users, Cpu, CheckCircle2, Sparkles, Sliders, ChevronLeft, ChevronRight } from "lucide-react";

export default function Enfoque() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const pillars = [
    {
      icon: Users,
      iconWrap: "bg-brand-cream/80 border-brand-primary/20",
      iconClass: "text-brand-primary",
      checkClass: "text-brand-primary",
      labelClass: "text-brand-primary",
      label: "Pilar 01 // Sentido Humano",
      title: "Las personas ponen el criterio",
      description:
        "La visión, el corazón, la empatía, la ética y la toma de decisiones complejas. Sin criterio humano, las herramientas más avanzadas no tienen dirección.",
      points: [
        "Definición clara de objetivos y prioridades",
        "Relaciones genuinas con clientes y comunidad",
        "Intuición creativa y liderazgo estratégico"
      ]
    },
    {
      icon: Cpu,
      iconWrap: "bg-neutral-100/80 border-neutral-300/60",
      iconClass: "text-black",
      checkClass: "text-black",
      labelClass: "text-neutral-600",
      label: "Pilar 02 // Potencia Operativa",
      title: "La tecnología pone la fuerza",
      description:
        "La velocidad, el orden matemático, la automatización de lo repetitivo y la inteligencia artificial para acelerar procesos y liberar el tiempo productivo.",
      points: [
        "Eliminación de cuellos de botella y tareas mecánicas",
        "Modelos de IA generativa aplicados al día a día",
        "Procesos escalables sin desgaste ni improvisación"
      ]
    },
    {
      icon: Sparkles,
      iconWrap: "bg-brand-primary/10 border-brand-primary/25",
      iconClass: "text-brand-primary",
      checkClass: "text-brand-primary",
      labelClass: "text-brand-primary",
      label: "Gestor de Proyectos // Dirección Estratégica",
      title: "Como Gestor de Proyectos",
      description:
        "Mi trabajo es diseñar ese engranaje a tu medida. No te vendo tecnología para que te adaptes a ella; creo el sistema que tu equipo o tu proyecto necesitan para que las herramientas trabajen para ustedes, y no al revés.",
      points: []
    }
  ];

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const scrollToCard = useCallback((direction: number) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.offsetWidth : el.clientWidth * 0.9;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  }, []);

  const handleScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const cards = Array.from(el.querySelectorAll("[data-card]")) as HTMLElement[];
    const trackRect = el.getBoundingClientRect();
    const center = trackRect.left + trackRect.width / 2;
    let closest = 0;
    let minDistance = Infinity;
    cards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      const cardCenter = rect.left + rect.width / 2;
      const distance = Math.abs(cardCenter - center);
      if (distance < minDistance) {
        minDistance = distance;
        closest = index;
      }
    });
    setActive(closest);
  }, []);

  return (
    <section 
      id="enfoque"
      className="relative w-full bg-gradient-to-b from-[#FEE8D2] via-[#FFFDFB] to-[#FFFDFB] border-t border-[#E8E2D8] py-24 lg:py-32 px-6 lg:px-12 z-20"
      data-purpose="concept-vision-section"
    >
      <div className="max-w-[1520px] mx-auto">
        
        {/* 1. Fila Superior: Título Técnico vs. Cita Editorial Manifiesto con Video Sutil de Fondo */}
        <div 
          id="vision" 
          className="relative grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-16 items-start p-4 sm:p-10 lg:p-14 rounded-3xl border border-[#E8E2D8] bg-[#FFF8F0]/20 backdrop-blur-[2px] shadow-sm overflow-hidden mb-16"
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

          {/* Overlay suave para resaltar los textos */}
          <div className="absolute inset-0 bg-black/15 pointer-events-none z-0" aria-hidden="true" />
          
          {/* Columna Izquierda: Label técnico "Concept vision" */}
          <div className="lg:col-span-4 relative z-10" data-purpose="vision-label">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-1.5 h-1.5 bg-brand-primary rounded-full animate-pulse"></span>
              <span className="text-[9px] sm:text-xs font-onest uppercase tracking-[0.2em] font-semibold text-white [text-shadow:0_1px_6px_rgba(0,0,0,0.9)]">
                ABOUT PROJECT // 01 SISTEMAS DIGITALES
              </span>
            </div>
            <h2 className="font-onest text-lg sm:text-2xl lg:text-4xl text-white font-bold tracking-tight [text-shadow:0_2px_10px_rgba(0,0,0,0.9)]">
              Concept vision
            </h2>
            <p className="text-[11px] sm:text-sm text-white mt-2 max-w-sm font-onest font-medium leading-relaxed [text-shadow:0_1px_6px_rgba(0,0,0,0.9)]">
              Sistemas diseñados a medida donde las personas lideran y la tecnología potencia cada paso.
            </p>
          </div>

          {/* Columna Derecha: Manifiesto Editorial de Gran Escala */}
          <div className="lg:col-span-8 relative z-10" data-purpose="vision-quote">
            <blockquote className="text-sm sm:text-2xl lg:text-3xl font-normal leading-relaxed lg:leading-[1.4] text-white font-onest [text-shadow:0_2px_10px_rgba(0,0,0,0.9)]">
              <span className="text-brand-primary font-michroma mr-1 text-xl sm:text-3xl">“</span>
              Avanza Ya es el espacio donde diseñamos{" "}
              <span className="text-white font-semibold underline decoration-brand-primary/50 underline-offset-4 sm:underline-offset-8">
                sistemas a medida
              </span>{" "}
              que integran el criterio de las personas, gestión estratégica e{" "}
              <span className="text-white font-semibold border-b-2 border-brand-primary/40 pb-0.5">
                IA como herramienta
              </span>{" "}
              para potenciar proyectos reales.
              <span className="text-brand-primary font-michroma ml-1 text-xl sm:text-3xl">”</span>
            </blockquote>

            {/* Ficha de Autor / Liderazgo */}
            <div className="mt-5 sm:mt-10 flex items-center gap-4 pt-4 sm:pt-6 border-t border-[#E8E2D8]/80">
              <div>
                <p className="text-xs sm:text-sm font-bold text-white tracking-wide font-onest [text-shadow:0_1px_6px_rgba(0,0,0,0.9)]">
                  Lucas Avenente
                </p>
                <p className="text-[10px] sm:text-xs text-brand-primary font-onest font-semibold tracking-wider uppercase [text-shadow:0_1px_6px_rgba(0,0,0,0.9)]">
                  Gestor de Proyectos &bull; Dirección Estratégica
                </p>
                <p className="text-[9px] sm:text-[11px] text-white/80 font-onest tracking-widest uppercase [text-shadow:0_1px_6px_rgba(0,0,0,0.9)]">
                  AVANZA YA GLOBAL LABS
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* 2. El Enfoque Central: imagen centrada y tarjetas debajo */}
        <div className="relative py-10 sm:py-14 border-b border-[#E8E2D8]">
          <div className="max-w-4xl mx-auto">

            {/* Imagen de fondo centrada: la chica queda visible */}
            <div className="relative h-[340px] sm:h-[430px] rounded-3xl overflow-hidden border border-[#E8E2D8] shadow-sm">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
                src="https://res.cloudinary.com/dq9lqahdf/video/upload/v1795712107/Chica_sosteniendo_guitarra_103120f7_djqezm.mp4"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

              {/* Header sobre la parte baja de la imagen */}
              <div className="relative z-10 h-full flex flex-col items-center justify-end text-center px-5 pb-6 sm:pb-9">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/85 border border-white/50 text-brand-primary text-[10px] font-onest font-semibold uppercase tracking-widest mb-3 shadow-sm">
                  <Sliders className="w-3 h-3" />
                  <span>Metodología Operativa</span>
                </div>
                <h3
                  className="text-xl sm:text-3xl font-onest font-bold text-white tracking-tight mb-3"
                  style={{ textShadow: '0 2px 8px rgba(0,0,0,0.85), 0 1px 2px rgba(0,0,0,0.9)' }}
                >
                  ¿Qué es un verdadero sistema?
                </h3>
                <p
                  className="text-xs sm:text-base text-white font-onest leading-relaxed max-w-xl mx-auto"
                  style={{ textShadow: '0 1px 6px rgba(0,0,0,0.8)' }}
                >
                  Un sistema no es un software complejo ni una automatización que nadie entiende. Un verdadero sistema es la{" "}
                  <span className="font-bold text-white" style={{ textShadow: '0 1px 6px rgba(0,0,0,0.8)' }}>articulación natural entre personas y tecnología</span>.
                </p>
              </div>
            </div>

            {/* Tarjetas debajo de la imagen — una por vista con botones para deslizar */}
            <div className="mt-5 sm:mt-6">

              <div className="flex md:hidden items-center justify-between gap-3 mb-3">
                <span className="text-[10px] font-onest uppercase tracking-widest text-neutral-500 font-semibold">
                  Desliza las tarjetas &nbsp;·&nbsp; {active + 1}/{pillars.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => scrollToCard(-1)}
                    disabled={active === 0}
                    aria-label="Tarjeta anterior"
                    className="w-9 h-9 rounded-full bg-white border border-[#E8E2D8] text-neutral-700 flex items-center justify-center shadow-sm disabled:opacity-35 active:scale-95 transition"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToCard(1)}
                    disabled={active === pillars.length - 1}
                    aria-label="Tarjeta siguiente"
                    className="w-9 h-9 rounded-full bg-white border border-[#E8E2D8] text-neutral-700 flex items-center justify-center shadow-sm disabled:opacity-35 active:scale-95 transition"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div
                ref={trackRef}
                onScroll={handleScroll}
                className="flex md:grid md:grid-cols-2 gap-0 md:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar"
              >
                {pillars.map((pillar, index) => {
                  const Icon = pillar.icon;
                  const isQuote = pillar.points.length === 0;
                  return (
                    <motion.div
                      key={pillar.title}
                      data-card
                      className={`shrink-0 w-full md:w-auto snap-center rounded-2xl p-5 sm:p-6 border shadow-sm relative group overflow-hidden ${
                        isQuote
                          ? "bg-[#FFF8F0] border-brand-primary/25 md:col-span-2"
                          : "bg-white border-[#E8E2D8]"
                      }`}
                      animate={
                        isMobile
                          ? { scale: active === index ? 1 : 0.97, opacity: active === index ? 1 : 0.3 }
                          : { scale: 1, opacity: 1 }
                      }
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      whileHover={{ y: -3 }}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform ${pillar.iconWrap}`}>
                          <Icon className={`w-4 h-4 ${pillar.iconClass}`} />
                        </div>
                        <div className="min-w-0">
                          <span className={`text-[9px] font-onest font-semibold uppercase tracking-widest ${pillar.labelClass}`}>
                            {pillar.label}
                          </span>
                          <h4 className="text-base sm:text-lg font-onest font-bold text-black tracking-tight mt-1">
                            {pillar.title}
                          </h4>
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm text-neutral-700 font-onest leading-relaxed mt-3">
                        {pillar.description}
                      </p>

                      {pillar.points.length > 0 && (
                        <div className="space-y-1.5 pt-3 mt-3 border-t border-[#E8E2D8] font-onest text-[11px] sm:text-xs text-neutral-600">
                          {pillar.points.map((point) => (
                            <div key={point} className="flex items-center gap-2">
                              <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${pillar.checkClass}`} />
                              <span>{point}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* Indicador de progreso (solo móvil) */}
              <div className="flex md:hidden items-center justify-center gap-1.5 mt-4">
                {pillars.map((pillar, index) => (
                  <span
                    key={pillar.title}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      active === index ? "w-5 bg-brand-primary" : "w-1.5 bg-neutral-300"
                    }`}
                  />
                ))}
              </div>
            </div>

          </div>
        </div>


      </div>
    </section>
  );
}
