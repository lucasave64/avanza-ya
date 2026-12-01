import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { 
  Globe2, 
  TrendingUp, 
  GraduationCap, 
  Palette, 
  ArrowUpRight, 
  CheckCircle2, 
  Layers,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

export default function Services() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const scrollToCard = useCallback((direction: number) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.offsetWidth + 20 : el.clientWidth * 0.85;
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
  const services = [
    {
      id: "01",
      icon: Globe2,
      category: "Sistemas & Procesos",
      title: "Gestión de Proyectos y Sistemas a Medida",
      description: "Diseño, orden y coordinación de flujos operativos para que tu iniciativa funcione sin depender de la improvisación.",
      points: [
        "Diseño, orden y coordinación de procesos para que tu negocio funcione sin depender de la improvisación.",
        "Articulación de equipos (personas) con herramientas digitales (tecnología) para optimizar el día a día.",
        "Planificación estratégica, tableros de seguimiento, organización de tareas y flujos de trabajo claros.",
        "Estructuración de proyectos complejos desde la idea inicial hasta la puesta en marcha definitiva."
      ],
      tag: "CORE_ARCHITECTURE"
    },
    {
      id: "02",
      icon: TrendingUp,
      category: "Crecimiento & Marketing",
      title: "Consultoría y Estrategia Digital",
      description: "Acompañamiento integral para profesionales independientes, comercios y marcas que buscan profesionalizar su presencia y crecer con orden.",
      points: [
        "Acompañamiento integral para profesionales y emprendedores que buscan crecer de manera estructurada.",
        "Capacitación en ventas, marketing digital, persuasión y estrategia comercial (Caso: Agalma, Cuenca, Ecuador).",
        "Implementación práctica de IA generativa para la gestión diaria y la creación sistemática de contenidos.",
        "Soporte operativo continuo para el lanzamiento de canales digitales y plataformas educativas."
      ],
      tag: "EXPANSION_VECTOR"
    },
    {
      id: "03",
      icon: GraduationCap,
      category: "Educación & Adopción",
      title: "Capacitación Tecnológica e IA (1 a 1 y Grupal)",
      description: "Formación adaptada a cada necesidad, en lenguaje claro y 100% libre de tecnicismos inaccesibles.",
      points: [
        "Formación adaptada a cada necesidad, con pedagogía clara y aplicada a casos de uso reales.",
        "Clases particulares: Apoyo personalizado en tecnología y programación para estudiantes secundarios (exámenes aprobados y continuidad).",
        "Masterclasses: Talleres intensivos presenciales o virtuales sobre herramientas de IA generativa aplicada.",
        "Inclusión digital y soporte: Jornadas de soporte técnico para adultos mayores, resolviendo dudas cotidianas."
      ],
      tag: "TALENT_ACCELERATION"
    },
    {
      id: "04",
      icon: Palette,
      category: "Impacto & Comunidad",
      title: "Impulso Artístico y Proyectos Comunitarios",
      description: "Estrategia, comunicación y desarrollo de iniciativas con profundo impacto social, cultural y humano.",
      points: [
        "Estrategia, comunicación y desarrollo de iniciativas con impacto social y cultural.",
        "Acompañamiento y planificación de lanzamientos para artistas y marcas personales (Caso: Guada e Identidad Mestiza).",
        "Producción, edición y registro audiovisual profesional para redes sociales y canales de YouTube.",
        "Diseño asistido por IA de programas comunitarios enfocados en el encuentro humano y la participación activa (Caso: Centro de Jubilados San Martín)."
      ],
      tag: "COMMUNITY_IMPACT"
    }
  ];

  const whatsappMessage = encodeURIComponent(
    "Hola Lucas! Me interesan las soluciones de Avanza Ya y quisiera consultar sobre un servicio específico."
  );
  const whatsappUrl = `https://api.whatsapp.com/send?text=${whatsappMessage}`;

  return (
    <section 
      id="servicios" 
      className="relative w-full bg-[#FFFDFB] border-t border-[#E8E2D8] py-24 lg:py-32 px-6 lg:px-12 z-20"
    >
      <div className="max-w-[1520px] mx-auto">
        
        {/* Encabezado de Sección */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 pb-8 border-b border-[#E8E2D8]">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Layers className="w-4 h-4 text-brand-primary" />
              <span className="text-xs font-onest font-semibold uppercase tracking-[0.2em] text-neutral-500">
                02 // SOLUCIONES APLICADAS
              </span>
            </div>
            <h2 className="font-onest text-3xl sm:text-4xl lg:text-5xl text-black font-extrabold tracking-tight">
              Áreas de Trabajo &amp; Servicios
            </h2>
          </div>
          <p className="text-sm sm:text-base text-neutral-600 font-onest max-w-md">
            Soluciones estructuradas que combinan visión de negocio, coordinación humana y herramientas de vanguardia tecnológica.
          </p>
        </div>

        {/* Carrusel deslizable en móvil / grilla en desktop */}
        <div>
          {/* Flechas de navegación (solo móvil/tablet) */}
          <div className="flex lg:hidden items-center justify-between gap-3 mb-4">
            <span className="text-[10px] font-onest uppercase tracking-widest text-neutral-400 font-semibold">
              Desliza para explorar &nbsp;·&nbsp; {active + 1}/{services.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToCard(-1)}
                disabled={active === 0}
                aria-label="Servicio anterior"
                className="w-8 h-8 rounded-full bg-white border border-[#E8E2D8] text-neutral-700 flex items-center justify-center shadow-sm disabled:opacity-35 active:scale-95 transition"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToCard(1)}
                disabled={active === services.length - 1}
                aria-label="Servicio siguiente"
                className="w-8 h-8 rounded-full bg-white border border-[#E8E2D8] text-neutral-700 flex items-center justify-center shadow-sm disabled:opacity-35 active:scale-95 transition"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={trackRef}
            onScroll={handleScroll}
            className="flex lg:grid lg:grid-cols-2 gap-5 lg:gap-10 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar pb-4 lg:pb-0 -mx-6 px-6 lg:mx-0 lg:px-0"
          >
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.id}
                  data-card
                  className="luxury-card shrink-0 w-[86%] sm:w-[62%] lg:w-auto snap-center rounded-3xl p-5 sm:p-7 lg:p-10 flex flex-col justify-between group relative overflow-hidden"
                  animate={
                    isMobile
                      ? { scale: active === index ? 1 : 0.93, opacity: active === index ? 1 : 0.6 }
                      : { scale: 1, opacity: 1 }
                  }
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  whileHover={{ y: -4 }}
                >
                  <div>
                    {/* Top metadata row */}
                    <div className="flex items-center justify-between gap-3 mb-4 sm:mb-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#FEE8D2]/60 border border-brand-primary/20 group-hover:border-brand-primary/50 flex items-center justify-center transition-colors">
                          <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-brand-primary" />
                        </div>
                        <span className="text-[10px] sm:text-xs font-onest font-semibold uppercase tracking-widest text-neutral-500">
                          {service.category}
                        </span>
                      </div>
                      
                      <span className="text-xs font-onest font-bold text-neutral-400 group-hover:text-brand-primary transition-colors px-3 py-1 rounded-full bg-neutral-100">
                        {service.id}
                      </span>
                    </div>

                    {/* Title and Short Description */}
                    <h3 className="text-xl sm:text-2xl font-onest font-bold text-black tracking-tight mb-3 sm:mb-4 group-hover:text-brand-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-neutral-700 font-onest text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 font-normal">
                      {service.description}
                    </p>

                    {/* Points list */}
                    <div className="space-y-2 sm:space-y-3 pt-4 sm:pt-6 border-t border-[#E8E2D8] font-onest text-xs sm:text-sm text-neutral-600">
                      {service.points.map((point, pIndex) => (
                        <div key={pIndex} className="flex items-start gap-2.5 sm:gap-3">
                          <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-primary shrink-0 mt-0.5" />
                          <span className="leading-snug text-neutral-700 line-clamp-1 lg:line-clamp-none">{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom action row */}
                  <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-[#E8E2D8] flex flex-wrap items-center justify-between gap-3">
                    <span className="text-[10px] font-onest uppercase tracking-widest text-neutral-400 font-medium">
                      SYS_TAG: {service.tag}
                    </span>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-onest font-bold uppercase tracking-wider text-black group-hover:text-brand-primary group-hover:translate-x-1 transition-all"
                    >
                      <span>Consultar área</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-brand-primary" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Indicador de progreso (solo móvil/tablet) */}
          <div className="flex lg:hidden items-center justify-center gap-1.5 mt-4">
            {services.map((service, index) => (
              <span
                key={service.id}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  active === index ? "w-5 bg-brand-primary" : "w-1.5 bg-neutral-300"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Banner inferior de asesoramiento */}
        <div className="mt-16 p-6 sm:p-8 lg:p-10 rounded-3xl bg-black text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <h4 className="text-xl sm:text-2xl font-onest font-bold text-white tracking-tight">
              ¿No sabés cuál es el punto de partida para tu caso?
            </h4>
            <p className="text-sm text-neutral-300 font-onest mt-2 max-w-2xl">
              Hagamos un diagnóstico rápido de tu situación actual para ver qué herramientas y dinámicas de equipo te convienen incorporar primero.
            </p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs font-onest font-bold uppercase tracking-wider text-white bg-brand-primary hover:bg-[#e55c00] transition-all shrink-0 shadow-[0_4px_20px_rgba(255,103,1,0.4)]"
          >
            <span>Pedir Diagnóstico</span>
            <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
          </a>
        </div>

      </div>
    </section>
  );
}
