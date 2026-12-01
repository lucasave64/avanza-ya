import { useState, useEffect, useRef } from "react";
import { Instagram, Linkedin, Facebook } from "lucide-react";

// Custom useTypewriter hook per prompt specs
function useTypewriter(text: string, speed = 38, startDelay = 600) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed("");
    setDone(false);

    let currentIndex = 0;
    let intervalId: ReturnType<typeof setInterval> | null = null;

    const timeoutId = setTimeout(() => {
      intervalId = setInterval(() => {
        if (currentIndex < text.length) {
          currentIndex++;
          setDisplayed(text.slice(0, currentIndex));
        } else {
          setDone(true);
          if (intervalId) clearInterval(intervalId);
        }
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [text, speed, startDelay]);

  return { displayed, done };
}

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const prevXRef = useRef<number | null>(null);
  const targetTimeRef = useRef<number>(0);
  const isSeekingRef = useRef<boolean>(false);
  const durationRef = useRef<number>(0);

  const [pillsVisible, setPillsVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  // Typewriter effect
  const typewriterText = "En Avanza Ya trabajamos distinto: te ayudamos a diseñar y gestionar sistemas reales que integran el valor de las personas con la potencia de la tecnología y la Inteligencia Artificial aplicada.";
  const { displayed, done } = useTypewriter(typewriterText, 24, 400);

  // Trigger action pill buttons 400ms after page load
  useEffect(() => {
    const timer = setTimeout(() => {
      setPillsVisible(true);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  // Video metadata and seeking handlers
  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      durationRef.current = videoRef.current.duration;
      videoRef.current.currentTime = 0;
      targetTimeRef.current = 0;
    }
  };

  const handleSeeked = () => {
    if (!videoRef.current || !durationRef.current) {
      isSeekingRef.current = false;
      return;
    }

    // Queue next seek if targetTime has moved while seeking
    if (Math.abs(videoRef.current.currentTime - targetTimeRef.current) > 0.03) {
      videoRef.current.currentTime = targetTimeRef.current;
    } else {
      isSeekingRef.current = false;
    }
  };

  // Mouse-scrub video control logic
  useEffect(() => {
    const SENSITIVITY = 0.8;

    const handleMouseMove = (e: MouseEvent) => {
      // Don't scrub if user has scrolled past the hero section
      if (window.scrollY > window.innerHeight) return;

      if (prevXRef.current === null) {
        prevXRef.current = e.clientX;
        return;
      }

      const delta = e.clientX - prevXRef.current;
      prevXRef.current = e.clientX;

      const duration = durationRef.current || (videoRef.current ? videoRef.current.duration : 0);
      if (!duration || isNaN(duration)) return;

      const timeOffset = (delta / window.innerWidth) * SENSITIVITY * duration;
      const newTargetTime = Math.max(0, Math.min(duration, targetTimeRef.current + timeOffset));
      targetTimeRef.current = newTargetTime;

      if (videoRef.current && !isSeekingRef.current) {
        isSeekingRef.current = true;
        videoRef.current.currentTime = newTargetTime;
      }
    };

    const handleMouseLeave = () => {
      prevXRef.current = null;
    };

    // Touch support for mobile scrubbing
    const handleTouchMove = (e: TouchEvent) => {
      if (window.scrollY > window.innerHeight) return;
      if (e.touches.length === 0) return;

      const touchX = e.touches[0].clientX;
      if (prevXRef.current === null) {
        prevXRef.current = touchX;
        return;
      }

      const delta = touchX - prevXRef.current;
      prevXRef.current = touchX;

      const duration = durationRef.current || (videoRef.current ? videoRef.current.duration : 0);
      if (!duration || isNaN(duration)) return;

      const timeOffset = (delta / window.innerWidth) * SENSITIVITY * duration;
      const newTargetTime = Math.max(0, Math.min(duration, targetTimeRef.current + timeOffset));
      targetTimeRef.current = newTargetTime;

      if (videoRef.current && !isSeekingRef.current) {
        isSeekingRef.current = true;
        videoRef.current.currentTime = newTargetTime;
      }
    };

    const handleTouchEnd = () => {
      prevXRef.current = null;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", handleTouchEnd);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("hello@mainframe.co");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      {/* Background Video (mouse-scrub controlled) */}
      <video
        ref={videoRef}
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260530_042513_df96a13b-6155-4f6e-8b93-c9dee66fba08.mp4"
        muted
        playsInline
        preload="auto"
        onLoadedMetadata={handleLoadedMetadata}
        onSeeked={handleSeeked}
        className="fixed inset-0 z-0 object-cover pointer-events-none"
        style={{
          objectPosition: "70% center",
          width: "100%",
          height: "100%",
        }}
      />

      {/* Hero Section */}
      <section 
        className="relative z-10 w-full min-h-[100svh] flex flex-col justify-end pb-12 md:justify-center md:pb-0 px-5 sm:px-8 md:px-10 overflow-hidden"
      >
        {/* Redes sociales — esquina superior derecha */}
        <div className="absolute top-4 right-5 sm:top-5 sm:right-8 z-20 flex items-center gap-2">
          <a
            href="https://www.instagram.com/avanzayacba/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram @avanzayacba"
            title="Instagram · @avanzayacba"
            className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-md border border-black/10 flex items-center justify-center text-black hover:bg-black hover:text-white transition-colors"
          >
            <Instagram className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/lucas-avenente-06a18211/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn de Lucas Avenente"
            title="LinkedIn · Lucas Avenente"
            className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-md border border-black/10 flex items-center justify-center text-black hover:bg-black hover:text-white transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="https://www.facebook.com/profile.php?id=61581096805867"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook de Avanza Ya"
            title="Facebook · Avanza Ya"
            className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-md border border-black/10 flex items-center justify-center text-black hover:bg-black hover:text-white transition-colors"
          >
            <Facebook className="w-4 h-4" />
          </a>
        </div>

        {/* Content Container */}
        <div className="max-w-2xl relative z-10">
          
          {/* 1. Titular en mayúsculas: LA PERSONA PRIMERO */}
          <h1
            className="select-none mb-4 sm:mb-5 text-black font-extrabold uppercase tracking-tight"
            style={{
              fontSize: "clamp(24px, 4.5vw, 42px)",
              lineHeight: 1.15,
            }}
          >
            LA PERSONA PRIMERO.
          </h1>

          {/* 2. Typewriter text */}
          <p
            className="text-black mb-6 sm:mb-8 min-h-[64px] font-normal"
            style={{
              fontSize: "clamp(16px, 2.5vw, 22px)",
              lineHeight: 1.4,
            }}
          >
            {displayed}
            {!done && (
              <span className="inline-block w-[2px] h-[1.1em] bg-black align-middle ml-[2px] animate-blink" />
            )}
          </p>

          {/* 3. Action pill buttons */}
          <div
            className={`flex flex-wrap gap-y-1 transition-all duration-400 ease-out ${
              pillsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
            }`}
          >
            {/* 4 White pill buttons */}
            <a
              href="#vision"
              className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-black hover:text-white transition-colors duration-200 cursor-pointer"
            >
              Concept Vision
            </a>

            <a
              href="#servicios"
              className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-black hover:text-white transition-colors duration-200 cursor-pointer"
            >
              Áreas de Trabajo
            </a>

            <a
              href="#contacto"
              className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-black hover:text-white transition-colors duration-200 cursor-pointer"
            >
              Contacto
            </a>

            <a
              href="#proyectos"
              className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-black hover:text-white transition-colors duration-200 cursor-pointer"
            >
              Proyectos
            </a>

          </div>

        </div>
      </section>
    </>
  );
}
