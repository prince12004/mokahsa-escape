import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
} from "lucide-react";

// Desktop videos
import videoDesktop1 from "../assets/mains.mp4";
import videoDesktop2 from "../assets/mains2.mp4";

// Mobile videos
import videoMobile1 from "../assets/mainv1.mp4";
import videoMobile2 from "../assets/mainv2.mp4";

// Images
import main1 from "../assets/main1.png";
import main2 from "../assets/main2.png";
import main3 from "../assets/main3.png";

interface SlideItem {
  type: "image" | "video";
  src: string;
  alt?: string;
}

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  /* ---------- Detect Mobile ---------- */
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  /* ---------- Slides ---------- */
  const slides: SlideItem[] = [
    { type: "image", src: main1 },

    {
      type: "video",
      src: isMobile ? videoMobile1 : videoDesktop1,
    },

    { type: "image", src: main2 },

    {
      type: "video",
      src: isMobile ? videoMobile2 : videoDesktop2,
    },

    { type: "image", src: main3 },
  ];

  const currentSlideData = slides[currentSlide];

  /* ---------- Autoplay ---------- */
  const startAutoPlay = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
  };

  useEffect(() => {
    if (!isPlaying) return;

    if (currentSlideData.type === "image") {
      startAutoPlay();
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [currentSlide, isPlaying, currentSlideData.type]);

  /* ---------- Controls ---------- */
  const goToPrev = () =>
    setCurrentSlide((p) => (p - 1 + slides.length) % slides.length);

  const goToNext = () =>
    setCurrentSlide((p) => (p + 1) % slides.length);

  /* ---------- JSX ---------- */
  return (
    <section className="relative min-h-screen overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          {currentSlideData.type === "image" ? (
            <img
              src={currentSlideData.src}
              className="w-full h-full object-cover"
            />
          ) : (
            <video
              src={currentSlideData.src}
              autoPlay
              muted
              playsInline
              preload="metadata"
              className="w-full h-full object-cover"
              onEnded={goToNext}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Controls */}
      <button
        onClick={goToPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 p-3 rounded-full"
      >
        <ChevronLeft className="text-white" />
      </button>

      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 p-3 rounded-full"
      >
        <ChevronRight className="text-white" />
      </button>

      {/* Play / Pause */}
      <button
        onClick={() => setIsPlaying(!isPlaying)}
        className="absolute bottom-24 left-1/2 -translate-x-1/2 z-10 bg-white/20 p-3 rounded-full"
      >
        {isPlaying ? (
          <Pause className="text-white" />
        ) : (
          <Play className="text-white" />
        )}
      </button>

      {/* Scroll */}
      <button className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white">
        <ChevronDown className="animate-bounce" />
      </button>
    </section>
  );
};

export default Hero;
