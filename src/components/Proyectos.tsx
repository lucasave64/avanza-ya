import RunwayLookbook from "./RunwayLookbook";
import ProductShowcase from "./ProductShowcase";
import { ArrowLeftRight, Sparkles } from "lucide-react";

export default function Proyectos() {
  return (
    <section 
      id="proyectos" 
      className="relative w-full bg-gradient-to-b from-[#FFFDFB] via-[#FFF8F0] to-[#FFFDFB] border-t border-[#E8E2D8] py-24 lg:py-32 px-6 lg:px-12 z-20 overflow-hidden"
    >
      <div className="max-w-[1520px] mx-auto">
        
        {/* Encabezado General de la Sección Proyectos */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 pb-8 border-b border-[#E8E2D8]">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-primary animate-pulse"></span>
              <span className="text-xs font-onest font-semibold uppercase tracking-[0.2em] text-neutral-600">
                DEMOSTRACIONES INTERACTIVAS // IA GENERATIVA APLICADA
              </span>
            </div>
            <h2 className="font-onest text-3xl sm:text-5xl lg:text-6xl text-black font-extrabold tracking-tight">
              Proyectos
            </h2>
          </div>
          <p className="text-sm sm:text-base text-neutral-600 font-onest max-w-md">
            Explora aplicaciones interactivas en tiempo real: desde tiendas de alta costura hasta visualización de productos en 3D.
          </p>
        </div>

        {/* 1. PRIMERO: Ejemplo de tienda online con IA generativa (Maison Vell Runway Lookbook) */}
        <div className="mb-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4 pb-4 border-b border-[#E8E2D8]">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse"></span>
                <span className="text-xs font-onest font-semibold uppercase tracking-[0.2em] text-neutral-500">
                  DEMOSTRACIÓN 01 // MODA &amp; E-COMMERCE
                </span>
              </div>
              <h3 className="font-onest text-2xl sm:text-3xl lg:text-4xl text-black font-extrabold tracking-tight">
                Ejemplo de tienda online con IA generativa
              </h3>
            </div>
            
            {/* Indicador interactivo */}
            <div className="inline-flex items-center justify-center gap-2.5 px-4 py-2 rounded-full bg-white border border-[#E8E2D8] text-xs font-onest font-medium text-neutral-700 shadow-sm shrink-0 max-w-full text-center">
              <ArrowLeftRight className="w-3.5 h-3.5 text-brand-primary shrink-0" />
              <span>Desliza para izquierda o derecha para elegir</span>
            </div>
          </div>

          <RunwayLookbook />
        </div>

        {/* 2. LUEGO: Tu productos se pueden ver así (Three.js 3D Soda Bottles) */}
        <div className="pt-6">
          <ProductShowcase embedMode={true} />
        </div>

      </div>
    </section>
  );
}
