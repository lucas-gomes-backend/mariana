"use client"

import { motion } from "framer-motion"
import { CuteCat, KawaiiIceCream } from "./cute-illustrations"

const things = [
  {
    icon: "icecream",
    title: "Sorvete",
    description: "Porque todo momento com você é doce como um sorvete no verão.",
    color: "bg-primary/30",
  },
  {
    icon: "cat",
    title: "Gatinhos",
    description: "Fofos e aconchegantes, assim como você no meu abraço.",
    color: "bg-muted",
  },
  {
    icon: "star",
    title: "Estrelas",
    description: "Você brilha mais que todas as estrelas do céu.",
    color: "bg-accent/30",
  },
  {
    icon: "music",
    title: "Músicas",
    description: "Cada música que ouço me faz lembrar de você.",
    color: "bg-muted",
  },
  {
    icon: "hug",
    title: "Abraços",
    description: "Seu abraço é meu lugar seguro no mundo.",
    color: "bg-primary/35",
  },
  {
    icon: "sky",
    title: "Céu azul",
    description: "O mundo ficar mais belo ao seu lado",
    color: "bg-muted",
  },
]

function ThingIcon({ icon, className }: { icon: string; className?: string }) {
  switch (icon) {
    case "icecream":
      return <KawaiiIceCream className={className} flavor="blue" />
    case "cat":
      return <CuteCat className={className} />
    case "star":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      )
    case "music":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
        </svg>
      )
    case "hug":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      )
    case "sky":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
        </svg>
      )
    default:
      return null
  }
}

export function ThingsSection() {
  return (
    <section className="py-20 px-4 bg-secondary/30 relative overflow-hidden">
      {/* Decoração de fundo */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-10 right-20 text-primary/10"
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          <svg width="120" height="120" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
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
            Coisinhas que me lembram você ✨
          </h2>
          <p className="text-muted-foreground">
            O mundo inteiro me faz pensar em você
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {things.map((thing, index) => (
            <motion.div
              key={thing.title}
              className={`${thing.color} rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="flex flex-col items-center text-center">
                <motion.div
                  className={`mb-4 ${
                    thing.icon === "icecream" || thing.icon === "cat"
                      ? "w-20 h-20"
                      : "w-16 h-16 text-primary"
                  }`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <ThingIcon icon={thing.icon} className="w-full h-full" />
                </motion.div>
                <h3
                  className="text-xl text-foreground mb-2"
                  style={{ fontFamily: "var(--font-dancing)" }}
                >
                  {thing.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {thing.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
