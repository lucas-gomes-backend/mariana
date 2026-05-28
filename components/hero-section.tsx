"use client"

import { motion } from "framer-motion"
import { CuteCat, KawaiiIceCream } from "./cute-illustrations"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20 overflow-hidden">
      {/* Decorações de fundo */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 opacity-20"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <svg width="100" height="100" viewBox="0 0 24 24" fill="currentColor" className="text-primary">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        </motion.div>
        <motion.div
          className="absolute bottom-32 right-10 opacity-20"
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        >
          <svg width="80" height="80" viewBox="0 0 24 24" fill="currentColor" className="text-accent">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </motion.div>
      </div>

      {/* Gatinho decorativo */}
      <motion.div
        className="absolute top-20 right-8 md:right-20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <CuteCat className="w-20 h-20 md:w-28 md:h-28" />
      </motion.div>

      {/* Sorvete decorativo */}
      <motion.div
        className="absolute bottom-20 left-8 md:left-20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <KawaiiIceCream className="w-16 h-24 md:w-20 md:h-32" flavor="pink" />
      </motion.div>

      {/* Conteúdo principal */}
      <motion.div
        className="relative z-10 text-center max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Fita decorativa superior */}
        <motion.div
          className="absolute -top-8 left-1/2 -translate-x-1/2 w-20 h-6 bg-primary/20 rotate-[-5deg] rounded-sm"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
        />

        <motion.h1
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-4 md:mb-6 px-2"
          style={{ fontFamily: "var(--font-dancing)" }}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
        >
          Eu amo você{" "}
          <motion.span
            className="inline-block text-primary"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            ❤️
          </motion.span>
        </motion.h1>

        <motion.p
          className="text-lg sm:text-xl md:text-2xl text-foreground/70 mb-6 md:mb-8 leading-relaxed px-4"
          style={{ fontFamily: "var(--font-dancing)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Este cantinho foi feito especialmente para você, meu amor.
          <br className="hidden sm:block" />
          <span className="sm:hidden"> </span>
          Um lugar onde cada detalhe foi pensado com carinho.
        </motion.p>

        <motion.div
          className="flex justify-center gap-4 px-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <motion.button
            className="px-6 py-3 md:px-8 md:py-4 bg-primary text-primary-foreground rounded-full text-base md:text-lg font-medium shadow-lg"
            whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              document.getElementById("cartas")?.scrollIntoView({ behavior: "smooth" })
            }}
          >
            Ver minhas cartas 💌
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-foreground/40"
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </motion.div>
    </section>
  )
}
