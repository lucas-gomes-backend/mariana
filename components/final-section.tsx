"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { HappyCat } from "./cute-illustrations"

export function FinalSection() {
  const [showLove, setShowLove] = useState(false)

  const handleClick = () => {
    setShowLove(true)
  }

  return (
    <section className="py-20 px-4 relative overflow-hidden bg-secondary/20">
      <div className="max-w-3xl mx-auto">
        <motion.div
          className="relative bg-card paper-texture rounded-3xl p-8 md:p-12 shadow-lg"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* Fitas decorativas */}
          <div className="absolute -top-3 left-12 w-16 h-5 bg-primary/40 rounded-sm rotate-[-10deg]" />
          <div className="absolute -top-3 right-12 w-16 h-5 bg-accent/40 rounded-sm rotate-[8deg]" />
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-20 h-5 bg-primary/30 rounded-sm rotate-[2deg]" />

          {/* Linhas de caderno */}
          <div className="absolute inset-0 notebook-lines opacity-20 rounded-3xl overflow-hidden" />

          <div className="relative z-10 text-center">
            <motion.div
              className="text-5xl mb-6"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              💌
            </motion.div>

            <h2
              className="text-3xl md:text-4xl text-foreground mb-8"
              style={{ fontFamily: "var(--font-dancing)" }}
            >
              Uma última carta...
            </h2>

            <div
              className="text-lg md:text-xl text-foreground/80 leading-relaxed space-y-4 mb-10"
              style={{ fontFamily: "var(--font-dancing)" }}
            >
              <p>Meu amor,</p>
              <p>
                Se eu pudesse escolher qualquer lugar no mundo para estar,
                eu escolheria sempre estar ao seu lado.
              </p>
              <p>
                Você é a pessoa que me faz sorrir sem motivo,
                que transforma dias comuns em extraordinários,
                que me faz acreditar que o amor de verdade existe.
              </p>
              <p>
                Obrigado por ser você.
                Obrigado por me amar.
                Obrigado por existir.
              </p>
              <p className="text-primary font-medium pt-4">
                Te amo mais do que existe palavras para descrever. 💕
              </p>
            </div>

            <motion.button
              className="px-10 py-5 bg-primary text-primary-foreground rounded-full text-xl font-medium shadow-lg"
              style={{ fontFamily: "var(--font-dancing)" }}
              whileHover={{ scale: 1.05, boxShadow: "0 15px 40px rgba(0,0,0,0.15)" }}
              whileTap={{ scale: 0.95 }}
              onClick={handleClick}
            >
              Clique aqui se você também me ama 💖
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Animação de amor */}
      <AnimatePresence>
        {showLove && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Corações explodindo */}
            {Array.from({ length: 30 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-primary"
                initial={{
                  x: 0,
                  y: 0,
                  scale: 0,
                  opacity: 1,
                }}
                animate={{
                  x: (Math.random() - 0.5) * window.innerWidth,
                  y: (Math.random() - 0.5) * window.innerHeight,
                  scale: [0, 1.5, 1],
                  opacity: [1, 1, 0],
                  rotate: Math.random() * 360,
                }}
                transition={{
                  duration: 2,
                  delay: i * 0.05,
                  ease: "easeOut",
                }}
              >
                <svg width={20 + Math.random() * 30} height={20 + Math.random() * 30} viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </motion.div>
            ))}

            <motion.div
              className="relative z-10 text-center p-8"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
            >
              <motion.div
                className="flex justify-center gap-4 mb-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <HappyCat className="w-24 h-24" />
                <HappyCat className="w-24 h-24" />
              </motion.div>

              <motion.h2
                className="text-4xl md:text-6xl text-foreground mb-6"
                style={{ fontFamily: "var(--font-dancing)" }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
              >
                Você é meu lugar favorito no mundo. 💕
              </motion.h2>

              <motion.p
                className="text-xl text-muted-foreground mb-8"
                style={{ fontFamily: "var(--font-dancing)" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.3 }}
              >
                Te amo infinitos tantos ✨
              </motion.p>

              <motion.button
                className="px-8 py-4 bg-secondary text-secondary-foreground rounded-full text-lg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                onClick={() => setShowLove(false)}
                whileHover={{ scale: 1.05 }}
              >
                Ver o site novamente 💌
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
