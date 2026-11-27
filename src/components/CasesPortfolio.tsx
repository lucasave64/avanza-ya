import { useState } from "react";
import { motion } from "motion/react";
import { ExternalLink, MapPin, FolderGit2 } from "lucide-react";

// @ts-ignore
import videoPromoIA from "@/src/assets/images/public/Promo cursos IA Avanza ya 2.mp4";
// @ts-ignore
import videoTerere from "@/src/assets/images/public/Terere listo para usar.mp4";
// @ts-ignore
import videoMundia from "@/src/assets/images/public/Promo mundia - La Verdu.mp4";
// @ts-ignore
import videoGrabacion from "@/src/assets/images/public/Grabación de pantalla desde 2026-06-23 10-22-23.mp4";

export default function CasesPortfolio() {
  const cases = [
    {
      id: "agalma",
      client: "Agalma Clínica Integrativa",
      location: "Cuenca, Ecuador",
      subtitle: "Sistemas, consultoría integral y lanzamiento audiovisual",
      description: "Más de 3 años acompañando a Gonzalo Malvar en la gestión de su práctica, capacitando en ventas, marketing, persuasión y adopción tecnológica. Diseñamos el sistema operativo y de comunicación para el lanzamiento de su canal de YouTube educativo y la proyección de su plataforma de cursos.",
      tags: ["Consultoría 3+ Años", "Sistemas Operativos", "YouTube & Cursos"],
      videoSrc: videoPromoIA
    },
    {
      id: "guada",
      client: "Guada e Identidad Mestiza",
      location: "Córdoba, Argentina",
      subtitle: "Gestión, impulso artístico y registro audiovisual",
      description: "Acompañamiento estratégico y operativo en el salto artístico más importante del proyecto, combinando planificación de difusión, coordinación del equipo y cobertura en video de sus presentaciones en vivo.",
      tags: ["Gestión Artística", "Cobertura en Vivo", "Estrategia de Difusión"],
      videoSrc: videoMundia
    },
    {
      id: "san-martin",
      client: "Centro de Jubilados San Martín",
      project: "Programa Promotores del Buen Vivir",
      location: "Córdoba, Argentina",
      subtitle: "Planificación con IA, impacto social y cobertura cultural",
      description: "Diseño asistido por IA de un programa innovador de integración social para varones adultos mayores, enfocado en el encuentro genuino y las experiencias compartidas. Cobertura audiovisual de actividades culturales como la Noche de los Museos 2026.",
      tags: ["Diseño Asistido por IA", "Impacto Social", "Noche de los Museos"],
      videoSrc: videoTerere
    },
    {
      id: "educacion",
      client: "Capacitación 1 a 1 y Jornadas Comunitarias",
      location: "Presencial & Remoto",
      subtitle: "Resultados concretos en educación e inclusión tecnológica",
      description: "Clases particulares de programación para estudiantes de nivel secundario (con exámenes aprobados y procesos de continuidad sostenida), sumadas a masterclasses y jornadas presenciales de soporte técnico para adultos mayores.",
      tags: ["Educación 1 a 1", "Programación", "Inclusión Digital Adultos Mayores"],
      videoSrc: videoGrabacion
    }
  ];

  const [activeTab, setActiveTab] = useState(0);
  const activeCase = cases[activeTab];

  return (
    <section 
      id="casos" 
      className="relative bg-gradient-to-b from-[#FFFDFB] via-[#FDFBF7] to-[#FEE8D2]/40 border-t border-[#E8E2D8] py-24 lg:py-32 px-6 lg:px-12 z-20"
    >
      <div className="max-w-[1520px] mx-auto">
        
        {/* Encabezado */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 pb-8 border-b border-[#E8E2D8]">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <FolderGit2 className="w-4 h-4 text-brand-primary" />
              <span className="text-xs font-onest font-semibold uppercase tracking-[0.2em] text-neutral-500">
                03 // CASOS REALES &amp; TRAYECTORIA
              </span>
            </div>
            <h2 className="font-onest text-3xl sm:text-4xl lg:text-5xl text-black font-extrabold tracking-tight">
              Portafolio de Impacto
            </h2>
          </div>
          <p className="text-sm sm:text-base text-neutral-600 font-onest max-w-md">
            Sistemas implementados, acompañamiento operativo y producción multimedia para proyectos que evolucionan en el mundo real.
          </p>
        </div>

        {/* Selector de pestañas de casos */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
          {cases.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(index)}
              className={`p-5 rounded-2xl text-left border transition-all cursor-pointer ${
                activeTab === index
                  ? "bg-white border-brand-primary shadow-md"
                  : "bg-white/60 border-[#E8E2D8] hover:border-black/20 hover:bg-white"
              }`}
            >
              <span className={`text-[10px] font-onest font-bold uppercase tracking-widest block mb-1 ${
                activeTab === index ? "text-brand-primary" : "text-neutral-400"
              }`}>
                Caso 0{index + 1}
              </span>
              <p className="text-xs sm:text-sm font-onest font-bold text-black tracking-tight line-clamp-1">
                {item.client}
              </p>
            </button>
          ))}
        </div>

        {/* Visor interactivo del caso activo */}
        <div className="luxury-card rounded-3xl p-6 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Lado Izquierdo: Ficha descriptiva */}
          <div className="lg:col-span-6 flex flex-col justify-between h-full space-y-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-onest font-semibold text-brand-primary uppercase tracking-widest mb-3">
                <MapPin className="w-3.5 h-3.5" />
                <span>{activeCase.location}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-onest font-bold text-black tracking-tight mb-3">
                {activeCase.client}
              </h3>

              <p className="text-sm font-onest font-semibold text-brand-primary uppercase tracking-wider mb-6">
                {activeCase.subtitle}
              </p>

              <p className="text-base text-neutral-700 font-onest leading-relaxed mb-6">
                {activeCase.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-[#E8E2D8]">
                {activeCase.tags.map((tag, tIdx) => (
                  <span 
                    key={tIdx}
                    className="cream-pill px-3.5 py-1.5 rounded-full text-xs font-onest font-medium"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA específico */}
            <div className="pt-6 border-t border-[#E8E2D8] flex items-center justify-between">
              <span className="text-xs font-onest font-semibold text-neutral-400 uppercase tracking-widest">
                VERIFICADO &bull; AVANZA YA
              </span>

              <a
                href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`Hola Lucas, me llamó la atención el caso de ${activeCase.client} y quisiera charlar sobre una solución similar.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-onest font-bold uppercase tracking-wider text-black hover:text-brand-primary transition-colors"
              >
                <span>Conversar sobre este caso</span>
                <ExternalLink className="w-3.5 h-3.5 text-brand-primary" />
              </a>
            </div>
          </div>

          {/* Lado Derecho: Reproductor de Video */}
          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-[#E8E2D8] bg-black aspect-video group shadow-xl">
            <video 
              key={activeCase.videoSrc}
              src={activeCase.videoSrc}
              className="w-full h-full object-cover"
              controls
              playsInline
              preload="metadata"
            />
          </div>

        </div>

      </div>
    </section>
  );
}
