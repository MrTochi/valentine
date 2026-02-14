import { useState, useRef } from "react";
import { motion } from "framer-motion";

export default function App() {
  const [started, setStarted] = useState(false);
  const audioRef = useRef(null);

 const handleStart = async () => {
  setStarted(true);
  if (audioRef.current) {
    try {
      // Try to play the audio
      await audioRef.current.play();
    } catch (err) {
      // If the browser blocks autoplay, show a warning in console
      console.warn("Audio playback was prevented by the browser:", err);
    }
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-600 via-rose-500 to-red-600 p-6 text-white text-center overflow-hidden">
      
      {/* Background Music */}
      <audio ref={audioRef} loop>
        <source src="/music.mp3" type="audio/mpeg" />
      </audio>

      {!started ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <h1 className="text-4xl font-bold">Hey My Love ❤️</h1>
          <button
            onClick={handleStart}
            className="px-8 py-4 bg-white text-rose-600 rounded-2xl text-lg font-semibold shadow-xl hover:scale-105 transition"
          >
            Click To Open 💌
          </button>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-xl space-y-6"
        >
          {/* Floating Heart */}
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="text-5xl"
          >
            ❤️
          </motion.div>

          <h1 className="text-4xl font-bold">Happy Valentine, Pinom Pinom 💕</h1>

          <p className="text-lg leading-relaxed">
            You are my peace, my happiness, and my favorite person in the entire
            world. Every day with you feels like a beautiful blessing I never
            want to lose.
          </p>

          <p className="text-xl font-semibold">I choose you. Today. Tomorrow. Always. 💍❤️</p>

          {/* Floating Hearts in Background */}
          <div className="absolute bottom-0 left-0 w-full text-3xl animate-[float_10s_linear_infinite]">
            ❤️ ❤️ ❤️ ❤️ ❤️ ❤️ ❤️ ❤️ ❤️
          </div>
        </motion.div>
      )}
    </div>
  );
}
