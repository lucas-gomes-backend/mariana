"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface LoveLetterProps {
  title: string
  content: string
  rotation?: number
  color?: string
}

function LoveLetter({ title, content, rotation = 0, color = "bg-card" }: LoveLetterProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <motion.div
      className="relative cursor-pointer"
      style={{ rotate: rotation }}
      whileHover={{ scale: 1.02 }}
      onClick={() => setIsOpen(!isOpen)}
    >
      {/* Envelope */}
      <motion.div
        className={`relative w-full max-w-sm mx-auto ${color} rounded-lg shadow-lg overflow-hidden`}
        animate={{ rotateX: isOpen ? 180 : 0 }}
        transition={{ duration: 0.5 }}
        style={{ transformStyle: "preserve-3d", perspective: 1000 }}
      >
        {/* Frente do envelope */}
        <div
          className="p-6 backface-hidden"
          style={{ backfaceVisibility: "hidden" }}
        >
          {/* Fita decorativa */}
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-16 h-5 bg-primary/30 rounded-sm rotate-[-2deg]" />
          
          <div className="pt-4 text-center">
            <motion.div
              className="text-4xl mb-2"
              animate={{ rotate: isOpen ? 0 : [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              💌
            </motion.div>
            <h3
              className="text-xl text-foreground font-medium"
              style={{ fontFamily: "var(--font-dancing)" }}
            >
              {title}
            </h3>
            <p className="text-sm text-muted-foreground mt-2">
              Toque para abrir
            </p>
          </div>
        </div>
      </motion.div>

      {/* Carta aberta (modal) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/20 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              className="relative max-w-lg w-full bg-card paper-texture rounded-2xl p-8 shadow-2xl"
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Fitas decorativas */}
              <div className="absolute -top-2 left-8 w-12 h-4 bg-primary/40 rounded-sm rotate-[-15deg]" />
              <div className="absolute -top-2 right-8 w-12 h-4 bg-accent/40 rounded-sm rotate-[10deg]" />

              {/* Linhas de caderno */}
              <div className="absolute inset-0 notebook-lines opacity-30 rounded-2xl overflow-hidden" />

              <div className="relative z-10">
                <h3
                  className="text-3xl text-foreground mb-6 text-center"
                  style={{ fontFamily: "var(--font-dancing)" }}
                >
                  {title}
                </h3>

                <p
                  className="text-lg text-foreground/80 leading-relaxed whitespace-pre-line"
                  style={{ fontFamily: "var(--font-dancing)" }}
                >
                  {content}
                </p>

                <div className="mt-8 text-right">
                  <span
                    className="text-xl text-primary"
                    style={{ fontFamily: "var(--font-dancing)" }}
                  >
                    Com todo meu amor 💕
                  </span>
                </div>
              </div>

              {/* Botão fechar */}
              <button
                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-foreground/50 hover:text-foreground transition-colors"
                onClick={() => setIsOpen(false)}
              >
                ×
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

const letters = [
  {
    title: "Para o meu coração",
    content: `Você sabe o que é acordar e saber que a pessoa mais especial do mundo escolheu você?

Eu sei. E é por isso que cada manhã é um presente.

Obrigado por existir meu amorzinho.`,
    rotation: -2,
    color: "bg-card",
  },
  {
    title: "Sobre seus olhos",
    content: `Seus olhos são meu lugar favorito.

Quando olho para eles, vejo todo um universo de amor, carinho e cumplicidade.

É ali que eu quero morar para sempre. Espero que um dia você consiga se ver, como eu te vejo.`,
    rotation: 3,
    color: "bg-muted",
  },
  {
    title: "Nosso amor",
    content: `Nosso amor é feito de pequenos momentos ((cliches)):

Um sorvete na noite, uma risada inesperada, um abraço apertado, um silêncio confortável.

E eu não trocaria nenhum desses momentos por nada.`,
    rotation: -1,
    color: "bg-muted",
  },
  {
    title: "Minha promessa",
    content: `Prometo estar ao seu lado em todos os momentos.

Nos dias de sol e nos dias de chuva.

Nas vitórias e nos desafios.

Você nunca vai estar sozinha, porque eu sempre vou estar aqui.`,
    rotation: 2,
    color: "bg-card",
  },
]

export function LettersSection() {
  return (
    <section id="cartas" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2
            className="text-4xl md:text-5xl text-foreground mb-4"
            style={{ fontFamily: "var(--font-dancing)" }}
          >
            Minhas cartas para você 💌
          </h2>
          <p className="text-muted-foreground">
            Cada carta guarda um pedacinho do meu coração ((ainda prefiro a mão 😬​))
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {letters.map((letter, index) => (
            <motion.div
              key={letter.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <LoveLetter {...letter} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
