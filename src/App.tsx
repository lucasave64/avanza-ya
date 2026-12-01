import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Enfoque from "./components/Enfoque";
import Services from "./components/Services";
import Proyectos from "./components/Proyectos";
import MotionShowcase from "./components/MotionShowcase";
import AboutMe from "./components/AboutMe";
import Contact from "./components/Contact";
import { Linkedin, Instagram, Facebook } from "lucide-react";
// @ts-ignore
import avanzaYaLogo from "@/src/assets/images/public/Logo Avanza Ya New.png";

export default function App() {
  return (
    <div className="min-h-screen bg-[#FFFDFB] text-black font-body selection:bg-brand-primary selection:text-white relative overflow-x-hidden">
      
      {/* 1. Global Ambient Backdrops (Below Hero) */}
      <div className="absolute top-[100vh] inset-x-0 bottom-0 pointer-events-none overflow-hidden z-0">
        <div 
          className="absolute top-[10%] left-[20%] w-[700px] h-[700px] rounded-full blur-[220px] bg-brand-primary/10 pointer-events-none"
        />
        
        <div 
          className="absolute top-[40%] right-[10%] w-[600px] h-[600px] rounded-full blur-[200px] bg-[#FEE8D2]/60 pointer-events-none"
        />

        <div 
          className="absolute bottom-[20%] left-[5%] w-[550px] h-[550px] rounded-full blur-[200px] bg-brand-primary/8 pointer-events-none"
        />
      </div>

      {/* 2. Top Navigation Bar */}
      <Navbar />

      {/* 3. Core Landing Page Contents */}
      <main className="relative z-10 w-full flex flex-col items-center">
        
        {/* 1. Portada (Hero) con video y degradado natural */}
        <Hero />

        {/* 2. El Enfoque (Personas + Tecnología & Concept Vision & Métricas) */}
        <Enfoque />

        {/* 3. Áreas de Trabajo y Servicios */}
        <Services />

        {/* 4. Sección Proyectos (Tienda Online IA + Botellas 3D) */}
        <Proyectos />

        {/* 5. Avanza Ya en Movimiento (Motion 3D) */}
        <MotionShowcase />

        {/* 5. Sobre mí y Respaldo Técnico (Lucas Avenente + Google Cloud Skills) */}
        <AboutMe />

        {/* 6. Contacto (Cierre) */}
        <Contact />

      </main>

      {/* 4. Site Footer en tono Warm Cream / Soft Gray */}
      <footer className="w-full py-12 border-t border-[#E8E2D8] bg-[#F9F6F1] relative z-10 text-xs font-onest text-neutral-600">
        <div className="max-w-[1520px] mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Logo & Slogan */}
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
            <img 
              src={avanzaYaLogo} 
              alt="Avanza Ya" 
              className="w-7 h-7 object-contain"
            />
            <span className="font-michroma text-sm font-bold text-black tracking-widest uppercase">
              AVANZA<span className="text-brand-primary">.</span>YA
            </span>
            <span className="hidden sm:inline text-neutral-400">|</span>
            <span className="w-full sm:w-auto text-xs text-neutral-600">
              Sistemas, tecnología e IA al servicio de tu proyecto.
            </span>
          </div>

          {/* Quick links */}
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs uppercase tracking-wider text-neutral-700 font-semibold">
            <a href="#vision" className="hover:text-brand-primary transition">Sistemas</a>
            <a href="#enfoque" className="hover:text-brand-primary transition">Enfoque</a>
            <a href="#servicios" className="hover:text-brand-primary transition">Servicios</a>
            <a href="#casos" className="hover:text-brand-primary transition">Casos</a>
            <a href="#contacto" className="hover:text-brand-primary transition">Contacto</a>
          </div>

          {/* Redes sociales */}
          <div className="flex items-center gap-2.5">
            <a
              href="https://www.linkedin.com/in/lucas-avenente-06a18211/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn de Lucas Avenente"
              title="LinkedIn · Lucas Avenente"
              className="w-9 h-9 rounded-full border border-[#E8E2D8] bg-white flex items-center justify-center text-neutral-600 hover:text-brand-primary hover:border-brand-primary transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://www.instagram.com/avanzayacba/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram @avanzayacba"
              title="Instagram · @avanzayacba"
              className="w-9 h-9 rounded-full border border-[#E8E2D8] bg-white flex items-center justify-center text-neutral-600 hover:text-brand-primary hover:border-brand-primary transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61581096805867"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook de Avanza Ya"
              title="Facebook · Avanza Ya"
              className="w-9 h-9 rounded-full border border-[#E8E2D8] bg-white flex items-center justify-center text-neutral-600 hover:text-brand-primary hover:border-brand-primary transition-colors"
            >
              <Facebook className="w-4 h-4" />
            </a>
          </div>

          {/* Location & Copyright */}
          <div className="flex items-center gap-2 text-right text-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Córdoba, Argentina &bull; Global Remote &bull; {new Date().getFullYear()}</span>
          </div>

        </div>
      </footer>

    </div>
  );
}
