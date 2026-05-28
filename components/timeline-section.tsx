"use client"

import { motion } from "framer-motion"

const moments = [
  {
    title: "O primeiro... copo",
    description: "Os copos as cegas que faziamos um para o outro.",
    emoji: "✨",
  },
  {
    title: "O primeiro... joelho?",
    description: "O primeiro toque, enquanto aprendia a jogar coup.",
    emoji: "😊",
  },
  {
    title: "A primeira... conversa?",
    description: "Teve algumas antes, mas a primeira mesmo, venho com aquela singela carta...",
    emoji: "💬",
  },
  {
    title: "O primeiro... beijo",
    description: "Eu sabia que queria você assim que te vi, naquela noite no miss...",
    emoji: "​😘​",
  },
  {
    title: "O primeiro... eu te amo",
    description: "Na sua antiga casa, lugar onde eu aprendemos tanto um sobre o outro...",
    emoji: "💕",
  },
  {
    title: "O primeiro... empecilho",
    description: "Mesmo em momentos ruins, conversamos e resolvemos ((odeio lembrar de você chorando))...",
    emoji: "😩​​",
  },
  {
    title: "O primeiro... natal",
    description: "Eu nunca ia deixar a maior amante do natal, sem decorar a própria casa...",
    emoji: "🎁​",
  },
  {
    title: "O primeiro... ano novo",
    description: "Foi ali que eu conheci a Mariana empática, aquela que nunca deixa um amigo na mão...",
    emoji: "🌠​",
  },
  {
    title: "O primeiro... carnaval",
    description: "Eu amo o quão apaixonada você é pelo o que gosta, seu olhos brilham de uma forma tão linda...",
    emoji: "🎉​",
  },
  {
    title: "Hoje e sempre",
    description: "Cada dia ao seu lado é uma nova página da nossa história de amor.",
    emoji: "💖",
  },
  {
    title: "Continua...",
    description: "",
    emoji: "🤭​",
  },
]

export function TimelineSection() {
  return (
    <section className="py-20 px-4 relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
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
            Nossa história 💫
          </h2>
          <p className="text-muted-foreground">
            Momentos que guardarei para sempre no coração
          </p>
        </motion.div>

        <div className="relative">
          {/* Linha central */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-primary/20 -translate-x-1/2 hidden md:block" />

          {moments.map((moment, index) => (
            <motion.div
              key={moment.title}
              className={`relative flex items-center mb-12 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Conteúdo */}
              <div className={`w-full md:w-5/12 ${index % 2 === 0 ? "md:pr-8 md:text-right" : "md:pl-8"}`}>
                <motion.div
                  className="bg-card paper-texture rounded-2xl p-6 shadow-sm relative"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {/* Fita decorativa */}
                  <div
                    className={`absolute -top-2 ${
                      index % 2 === 0 ? "right-4" : "left-4"
                    } w-10 h-3 bg-primary/30 rounded-sm ${
                      index % 2 === 0 ? "rotate-[8deg]" : "rotate-[-8deg]"
                    }`}
                  />

                  <span className="text-3xl mb-3 block">{moment.emoji}</span>
                  <h3
                    className="text-xl text-foreground mb-2"
                    style={{ fontFamily: "var(--font-dancing)" }}
                  >
                    {moment.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {moment.description}
                  </p>
                </motion.div>
              </div>

              {/* Ponto central */}
              <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary shadow-md items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-primary-foreground" />
              </div>

              {/* Espaço vazio */}
              <div className="hidden md:block w-5/12" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
