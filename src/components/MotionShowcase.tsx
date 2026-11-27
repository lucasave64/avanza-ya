import { motion } from "motion/react";
import { Boxes, BrainCircuit, Megaphone, ArrowUpRight } from "lucide-react";

const pilares = [
  { icon: Boxes, label: "Sistemas" },
  { icon: BrainCircuit, label: "IA" },
  { icon: Megaphone, label: "Comunicación" },
];

export default function MotionShowcase() {
  return (
    <section
      id="casos"
      className="relative w-full bg-gradient-to-b from-[#FFFDFB] via-[#FFF8F0] to-[#FFFDFB] border-t border-[#E8E2D8] py-24 lg:py-32 px-6 lg:px-12 z-20 overflow-hidden"
    >
      <div className="max-w-[1520px] mx-auto">
        {/* Encabezado */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 pb-8 border-b border-[#E8E2D8]"
        >
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-primary animate-pulse" />
              <span className="text-xs font-onest font-semibold uppercase tracking-[0.2em] text-neutral-500">
                03 // AVANZA YA EN MOVIMIENTO
              </span>
            </div>
            <h2 className="font-onest text-3xl sm:text-5xl lg:text-6xl text-black font-extrabold tracking-tight">
              Tu proyecto, en marcha
            </h2>
          </div>
          <p className="text-sm sm:text-base text-neutral-600 font-onest max-w-md">
            Un recorrido nocturno en 3D: sistemas, inteligencia artificial y comunicación
            acelerando juntos hacia resultados reales.
          </p>
        </motion.div>

        {/* Visor del motion 3D */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="luxury-card rounded-3xl p-3 sm:p-4 lg:p-5"
        >
          <div className="relative rounded-2xl overflow-hidden border border-[#E8E2D8] bg-black shadow-xl">
            <video
              src="/avanza-circuito.mp4"
              className="w-full aspect-video object-cover"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />

            {/* Etiqueta flotante */}
            <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[10px] font-onest font-semibold uppercase tracking-[0.18em] text-white">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-primary animate-pulse" />
              Motion 3D · En bucle
            </div>

            {/* Degradado inferior con marca */}
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 bg-gradient-to-t from-black/80 via-black/25 to-transparent">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="text-[10px] font-onest font-semibold uppercase tracking-[0.2em] text-brand-primary mb-1">
                    Recorrido Avanza Ya
                  </p>
                  <p className="font-michroma text-lg sm:text-2xl font-bold text-white tracking-widest uppercase">
                    Avanza<span className="text-brand-primary">.</span>Ya
                  </p>
                </div>

                <a
                  href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                    "Hola Lucas, vi el recorrido 3D de Avanza Ya y quiero poner mi proyecto en marcha."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-brand-primary text-white text-xs font-onest font-bold uppercase tracking-wider hover:bg-black transition-colors shrink-0"
                >
                  <span>Pon mi proyecto en marcha</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Pilares */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="flex flex-wrap items-center justify-center gap-3 mt-8"
        >
          {pilares.map(({ icon: Icon, label }) => (
            <span
              key={label}
              className="cream-pill inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-onest font-semibold text-neutral-700"
            >
              <Icon className="w-3.5 h-3.5 text-brand-primary" />
              {label}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
