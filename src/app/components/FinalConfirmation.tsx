import { motion } from "motion/react";
import { useEffect, useMemo } from "react";
import confetti from "canvas-confetti";
import { Heart, Sparkles } from "lucide-react";

export const FinalConfirmation = () => {
  /* ✅ Confetti Effect */
  useEffect(() => {
    const duration = 15 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#fbbf24", "#f43f5e", "#ec4899", "#fcd34d"],
      });

      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#fbbf24", "#f43f5e", "#ec4899", "#fcd34d"],
      });

      if (Date.now() < end) requestAnimationFrame(frame);
    })();

    setTimeout(() => {
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        colors: ["#f43f5e", "#ec4899", "#fbbf24"],
      });
    }, 300);
  }, []);

  /* ✅ Floating hearts generated ONCE (no rerender random bug) */
  const floatingHearts = useMemo(() => {
    return [...Array(10)].map((_, i) => ({
      id: i,
      size: 20 + Math.random() * 30,
      startX: Math.random() * 100,
      delay: i * 1.5,
    }));
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-y-auto overflow-x-hidden
 flex justify-center px-4 py-10 touch-pan-y overscroll-contain">
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30 pointer-events-none" />

      {/* Glow */}
      <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
        <div className="w-[80vw] h-[80vw] bg-rose-500/10 blur-[180px] rounded-full" />
      </div>


      
      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 w-full max-w-2xl"
      >
        {/* Sparkles */}
        <div className="flex justify-center gap-4 mb-6">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                scale: [1, 1.4, 1],
                opacity: [0.4, 1, 0.4],
              }}
              transition={{
                duration: 2.5,
                delay: i * 0.2,
                repeat: Infinity,
              }}
            >
              <Sparkles className="text-amber-300" size={18} />
            </motion.div>
          ))}
        </div>

        {/* Profile Image */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex justify-center mb-6"
        >
          <img
            src="https://media4.giphy.com/media/v1.Y2lkPTZjMDliOTUycHZ3azBsN2o0OHIyanhvMGw1b2gwYmF3eWFiandiczJtNzdoNHg5biZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/c3Q2EdrCKAsE8z94ZF/giphy.gif"
            alt="Us"
            className="w-40 h-40 sm:w-52 sm:h-52 rounded-full border-4 border-white/20 object-cover shadow-xl"
          />
        </motion.div>

        {/* Caption */}
        <div className="text-center mb-8">
          <p className="text-stone-200 text-sm sm:text-base px-6 py-3 bg-white/5 rounded-full inline-block backdrop-blur-md">
            Pretty face… I can't wait to do this to your cheeks 🥹💕
          </p>
        </div>

        {/* Main Content Box */}
        <div className="bg-black/20 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl px-6 sm:px-10 py-8 space-y-8">

          {/* Title */}
          <h1 className="text-3xl sm:text-5xl font-[Playfair_Display] text-center text-white">
            2025{" "}
            <span className="text-rose-400/60 mx-2">→</span>
            Our First Valentine
          </h1>

          {/* Declaration */}
          <p className="text-xl sm:text-3xl text-center text-amber-50 leading-relaxed">
            I choose you,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-300 via-pink-300 to-amber-200">
              Mbali AKA Shaka
            </span>
          </p>

          {/* Spotify Embed Responsive */}
          <div className="bg-white/5 rounded-2xl p-4 sm:p-6 text-center space-y-4">
            <p className="text-stone-300 text-xs sm:text-sm tracking-[0.25em] uppercase">
              Queen of my heart, my forever, my home 🌙
            </p>

            <div className="w-full overflow-hidden rounded-xl">
              <iframe
                className="w-full rounded-xl h-[220px] sm:h-[320px] md:h-[352px]"
                src="https://open.spotify.com/embed/playlist/1yoeVUXxj6EohOtRJKbfyc?utm_source=generator"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
              />
            </div>
          </div>

         

          {/* Signature */}
          <p className="text-center text-lg italic text-stone-400 font-[Dancing_Script]">
            Always. Kelebogile 💕
          </p>
        </div>
      </motion.div>

      {/* Floating Hearts */}
      {floatingHearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute text-rose-500/20 pointer-events-none"
          initial={{ x: `${heart.startX}%`, y: "110%" }}
          animate={{ y: "-10%", opacity: [0, 0.6, 0] }}
          transition={{
            duration: 14,
            repeat: Infinity,
            delay: heart.delay,
          }}
        >
          <Heart size={heart.size} fill="currentColor" />
        </motion.div>
      ))}
    </div>
  );
};
