// @ts-ignore
import avanzaYaLogo from "@/src/assets/images/public/Logo Avanza Ya New.png";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-30 px-5 sm:px-8 py-4 sm:py-5 flex items-center justify-between bg-transparent pointer-events-none">
      {/* Logo Avanza Ya Plateado */}
      <a 
        href="#" 
        className="flex items-center group pointer-events-auto select-none"
        title="Avanza Ya"
      >
        <img 
          src={avanzaYaLogo} 
          alt="Avanza Ya Logo" 
          className="h-11 sm:h-13 w-auto object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-sm"
        />
      </a>
    </header>
  );
}
