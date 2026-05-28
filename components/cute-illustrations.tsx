"use client"

import { motion } from "framer-motion"

export function CuteCat({ className = "" }: { className?: string }) {
  return (
    <motion.svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      whileHover={{ scale: 1.1, rotate: 5 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      {/* Corpo */}
      <ellipse cx="50" cy="65" rx="30" ry="25" fill="#F5E6D3" />
      {/* Cabeça */}
      <circle cx="50" cy="35" r="28" fill="#F5E6D3" />
      {/* Orelhas */}
      <path d="M25 20 L35 35 L20 35 Z" fill="#F5E6D3" />
      <path d="M75 20 L80 35 L65 35 Z" fill="#F5E6D3" />
      <path d="M27 22 L34 33 L23 33 Z" fill="#FFB5C5" />
      <path d="M73 22 L77 33 L66 33 Z" fill="#FFB5C5" />
      {/* Olhos */}
      <ellipse cx="40" cy="35" rx="6" ry="8" fill="#2D3436" />
      <ellipse cx="60" cy="35" rx="6" ry="8" fill="#2D3436" />
      <circle cx="42" cy="33" r="2" fill="white" />
      <circle cx="62" cy="33" r="2" fill="white" />
      {/* Nariz */}
      <ellipse cx="50" cy="43" rx="4" ry="3" fill="#FFB5C5" />
      {/* Boca */}
      <path d="M46 47 Q50 52 54 47" stroke="#2D3436" strokeWidth="1.5" fill="none" />
      {/* Bigodes */}
      <line x1="20" y1="40" x2="35" y2="42" stroke="#2D3436" strokeWidth="1" />
      <line x1="20" y1="45" x2="35" y2="45" stroke="#2D3436" strokeWidth="1" />
      <line x1="65" y1="42" x2="80" y2="40" stroke="#2D3436" strokeWidth="1" />
      <line x1="65" y1="45" x2="80" y2="45" stroke="#2D3436" strokeWidth="1" />
      {/* Bochechas */}
      <circle cx="32" cy="45" r="5" fill="#FFB5C5" opacity="0.5" />
      <circle cx="68" cy="45" r="5" fill="#FFB5C5" opacity="0.5" />
      {/* Rabo */}
      <path d="M80 70 Q95 50 85 40" stroke="#F5E6D3" strokeWidth="8" strokeLinecap="round" fill="none" />
    </motion.svg>
  )
}

export function SleepingCat({ className = "" }: { className?: string }) {
  return (
    <motion.svg
      className={className}
      viewBox="0 0 120 80"
      fill="none"
      animate={{ y: [0, -3, 0] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
    >
      {/* Corpo dormindo */}
      <ellipse cx="60" cy="55" rx="45" ry="20" fill="#F5E6D3" />
      {/* Cabeça */}
      <circle cx="30" cy="45" r="22" fill="#F5E6D3" />
      {/* Orelhas */}
      <path d="M12 28 L20 40 L8 38 Z" fill="#F5E6D3" />
      <path d="M48 28 L52 38 L40 40 Z" fill="#F5E6D3" />
      <path d="M14 30 L19 38 L11 37 Z" fill="#FFB5C5" />
      <path d="M46 30 L50 37 L41 38 Z" fill="#FFB5C5" />
      {/* Olhos fechados */}
      <path d="M20 45 Q25 48 30 45" stroke="#2D3436" strokeWidth="2" fill="none" />
      <path d="M32 45 Q37 48 42 45" stroke="#2D3436" strokeWidth="2" fill="none" />
      {/* Nariz */}
      <ellipse cx="30" cy="52" rx="3" ry="2" fill="#FFB5C5" />
      {/* Bochechas */}
      <circle cx="18" cy="50" r="4" fill="#FFB5C5" opacity="0.5" />
      <circle cx="42" cy="50" r="4" fill="#FFB5C5" opacity="0.5" />
      {/* Patinhas */}
      <ellipse cx="75" cy="65" rx="8" ry="5" fill="#F5E6D3" />
      <ellipse cx="90" cy="65" rx="8" ry="5" fill="#F5E6D3" />
      {/* Rabo enrolado */}
      <path d="M105 55 Q115 45 110 35 Q105 45 100 50" stroke="#F5E6D3" strokeWidth="8" strokeLinecap="round" fill="none" />
      {/* Zzz */}
      <text x="55" y="25" fill="#A5B4C3" fontSize="12" fontWeight="bold">z</text>
      <text x="65" y="18" fill="#A5B4C3" fontSize="14" fontWeight="bold">z</text>
      <text x="78" y="10" fill="#A5B4C3" fontSize="16" fontWeight="bold">z</text>
    </motion.svg>
  )
}

export function HappyCat({ className = "" }: { className?: string }) {
  return (
    <motion.svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      animate={{ rotate: [-5, 5, -5] }}
      transition={{ duration: 0.5, repeat: Infinity, ease: "easeInOut" }}
    >
      {/* Corpo */}
      <ellipse cx="50" cy="70" rx="25" ry="20" fill="#F5E6D3" />
      {/* Cabeça */}
      <circle cx="50" cy="40" r="25" fill="#F5E6D3" />
      {/* Orelhas */}
      <path d="M28 22 L36 35 L22 33 Z" fill="#F5E6D3" />
      <path d="M72 22 L78 33 L64 35 Z" fill="#F5E6D3" />
      <path d="M30 24 L35 33 L25 32 Z" fill="#FFB5C5" />
      <path d="M70 24 L75 32 L65 33 Z" fill="#FFB5C5" />
      {/* Olhos felizes */}
      <path d="M38 38 Q43 33 48 38" stroke="#2D3436" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M52 38 Q57 33 62 38" stroke="#2D3436" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* Nariz */}
      <ellipse cx="50" cy="45" rx="3" ry="2" fill="#FFB5C5" />
      {/* Boca sorrindo */}
      <path d="M44 50 Q50 58 56 50" stroke="#2D3436" strokeWidth="2" fill="none" />
      {/* Bochechas */}
      <circle cx="33" cy="45" r="5" fill="#FFB5C5" opacity="0.6" />
      <circle cx="67" cy="45" r="5" fill="#FFB5C5" opacity="0.6" />
      {/* Patinhas levantadas */}
      <ellipse cx="30" cy="75" rx="8" ry="6" fill="#F5E6D3" />
      <ellipse cx="70" cy="75" rx="8" ry="6" fill="#F5E6D3" />
      {/* Corações */}
      <path d="M15 20 C15 17, 18 15, 20 17 C22 15, 25 17, 25 20 C25 24, 20 28, 20 28 C20 28, 15 24, 15 20" fill="#FFB5C5" />
      <path d="M75 15 C75 12, 78 10, 80 12 C82 10, 85 12, 85 15 C85 19, 80 23, 80 23 C80 23, 75 19, 75 15" fill="#FFB5C5" />
    </motion.svg>
  )
}

export function KawaiiIceCream({ className = "", flavor = "pink" }: { className?: string; flavor?: "pink" | "blue" | "cream" }) {
  const colors = {
    pink: "#FFB5C5",
    blue: "#B5D8FF",
    cream: "#FFF5E6",
  }
  
  return (
    <motion.svg
      className={className}
      viewBox="0 0 60 100"
      fill="none"
      whileHover={{ scale: 1.1 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      {/* Casquinha */}
      <path d="M15 55 L30 95 L45 55 Z" fill="#DEB887" />
      <path d="M18 60 L25 85" stroke="#C4A06A" strokeWidth="1" />
      <path d="M22 60 L27 80" stroke="#C4A06A" strokeWidth="1" />
      <path d="M42 60 L35 85" stroke="#C4A06A" strokeWidth="1" />
      <path d="M38 60 L33 80" stroke="#C4A06A" strokeWidth="1" />
      {/* Sorvete */}
      <ellipse cx="30" cy="35" rx="22" ry="25" fill={colors[flavor]} />
      <ellipse cx="30" cy="55" rx="18" ry="8" fill={colors[flavor]} />
      {/* Olhos kawaii */}
      <ellipse cx="22" cy="32" rx="3" ry="4" fill="#2D3436" />
      <ellipse cx="38" cy="32" rx="3" ry="4" fill="#2D3436" />
      <circle cx="23" cy="31" r="1" fill="white" />
      <circle cx="39" cy="31" r="1" fill="white" />
      {/* Bochechas */}
      <circle cx="15" cy="40" r="4" fill="#FFB5C5" opacity="0.5" />
      <circle cx="45" cy="40" r="4" fill="#FFB5C5" opacity="0.5" />
      {/* Sorriso */}
      <path d="M25 42 Q30 48 35 42" stroke="#2D3436" strokeWidth="1.5" fill="none" />
    </motion.svg>
  )
}
