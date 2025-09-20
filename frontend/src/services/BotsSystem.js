// Sistema de 55 Bots con Stockfish + 6 IAs Principales
// Cada bot tiene personalidad, ELO y estilo de juego únicos

// 55 Bots principales con Stockfish
export const StockfishBots = {
  // Bots Principiantes (ELO 600-1000)
  bot01: {
    id: 'bot01',
    name: 'Principiante Luna',
    elo: 800,
    category: 'principiante',
    personality: 'cautious',
    style: 'defensive',
    description: 'Bot perfecto para empezar a jugar ajedrez',
    avatar: '🌙',
    difficulty: 1,
    stockfishConfig: {
      depth: 1,
      timeLimit: 100,
      personality: { contempt: -20, randomness: 0.4 }
    }
  },
  bot02: {
    id: 'bot02',
    name: 'Aprendiz Estrella',
    elo: 850,
    category: 'principiante',
    personality: 'curious',
    style: 'balanced',
    description: 'Le gusta explorar diferentes jugadas',
    avatar: '⭐',
    difficulty: 1,
    stockfishConfig: {
      depth: 1,
      timeLimit: 150,
      personality: { contempt: -10, randomness: 0.35 }
    }
  },
  bot03: {
    id: 'bot03',
    name: 'Novato Sol',
    elo: 900,
    category: 'principiante',
    personality: 'aggressive',
    style: 'attacking',
    description: 'Ataca sin calcular mucho',
    avatar: '☀️',
    difficulty: 2,
    stockfishConfig: {
      depth: 2,
      timeLimit: 200,
      personality: { contempt: 10, randomness: 0.3 }
    }
  },
  bot04: {
    id: 'bot04',
    name: 'Estudiante Cometa',
    elo: 950,
    category: 'principiante',
    personality: 'methodical',
    style: 'positional',
    description: 'Sigue principios básicos de apertura',
    avatar: '☄️',
    difficulty: 2,
    stockfishConfig: {
      depth: 2,
      timeLimit: 250,
      personality: { contempt: 0, randomness: 0.25 }
    }
  },
  bot05: {
    id: 'bot05',
    name: 'Rookie Planeta',
    elo: 1000,
    category: 'principiante',
    personality: 'enthusiastic',
    style: 'tactical',
    description: 'Ve algunas tácticas simples',
    avatar: '🪐',
    difficulty: 2,
    stockfishConfig: {
      depth: 3,
      timeLimit: 300,
      personality: { contempt: 5, randomness: 0.2 }
    }
  },

  // Bots Amateur (ELO 1000-1400)
  bot06: {
    id: 'bot06',
    name: 'Amateur Rayo',
    elo: 1050,
    category: 'amateur',
    personality: 'quick',
    style: 'blitz',
    description: 'Prefiere partidas rápidas',
    avatar: '⚡',
    difficulty: 3,
    stockfishConfig: {
      depth: 3,
      timeLimit: 200,
      personality: { contempt: 10, randomness: 0.15 }
    }
  },
  bot07: {
    id: 'bot07',
    name: 'Casual Nube',
    elo: 1100,
    category: 'amateur',
    personality: 'relaxed',
    style: 'positional',
    description: 'Juega sin presión, disfruta el juego',
    avatar: '☁️',
    difficulty: 3,
    stockfishConfig: {
      depth: 4,
      timeLimit: 400,
      personality: { contempt: -5, randomness: 0.1 }
    }
  },
  bot08: {
    id: 'bot08',
    name: 'Entusiasta Fuego',
    elo: 1150,
    category: 'amateur',
    personality: 'passionate',
    style: 'attacking',
    description: 'Le encanta atacar al rey enemigo',
    avatar: '🔥',
    difficulty: 3,
    stockfishConfig: {
      depth: 4,
      timeLimit: 350,
      personality: { contempt: 20, randomness: 0.12 }
    }
  },
  bot09: {
    id: 'bot09',
    name: 'Calculador Hielo',
    elo: 1200,
    category: 'amateur',
    personality: 'analytical',
    style: 'tactical',
    description: 'Calcula bien las tácticas básicas',
    avatar: '🧊',
    difficulty: 3,
    stockfishConfig: {
      depth: 5,
      timeLimit: 500,
      personality: { contempt: 0, randomness: 0.08 }
    }
  },
  bot10: {
    id: 'bot10',
    name: 'Explorador Viento',
    elo: 1250,
    category: 'amateur',
    personality: 'adventurous',
    style: 'creative',
    description: 'Busca jugadas originales',
    avatar: '💨',
    difficulty: 4,
    stockfishConfig: {
      depth: 5,
      timeLimit: 450,
      personality: { contempt: 5, randomness: 0.15 }
    }
  },
  bot11: {
    id: 'bot11',
    name: 'Estratega Bosque',
    elo: 1300,
    category: 'amateur',
    personality: 'strategic',
    style: 'positional',
    description: 'Entiende conceptos posicionales básicos',
    avatar: '🌲',
    difficulty: 4,
    stockfishConfig: {
      depth: 6,
      timeLimit: 600,
      personality: { contempt: -10, randomness: 0.06 }
    }
  },
  bot12: {
    id: 'bot12',
    name: 'Luchador Montaña',
    elo: 1350,
    category: 'amateur',
    personality: 'resilient',
    style: 'defensive',
    description: 'Defiende tenazmente posiciones difíciles',
    avatar: '⛰️',
    difficulty: 4,
    stockfishConfig: {
      depth: 6,
      timeLimit: 700,
      personality: { contempt: -15, randomness: 0.05 }
    }
  },
  bot13: {
    id: 'bot13',
    name: 'Aventurero Mar',
    elo: 1400,
    category: 'amateur',
    personality: 'bold',
    style: 'dynamic',
    description: 'Le gustan las posiciones complejas',
    avatar: '🌊',
    difficulty: 4,
    stockfishConfig: {
      depth: 7,
      timeLimit: 800,
      personality: { contempt: 10, randomness: 0.04 }
    }
  },

  // Bots Intermedios (ELO 1400-1800)
  bot14: {
    id: 'bot14',
    name: 'Intermedio Cristal',
    elo: 1450,
    category: 'intermedio',
    personality: 'precise',
    style: 'technical',
    description: 'Juega con precisión técnica',
    avatar: '💎',
    difficulty: 5,
    stockfishConfig: {
      depth: 8,
      timeLimit: 1000,
      personality: { contempt: 0, randomness: 0.03 }
    }
  },
  bot15: {
    id: 'bot15',
    name: 'Táctico Espada',
    elo: 1500,
    category: 'intermedio',
    personality: 'sharp',
    style: 'tactical',
    description: 'Especialista en combinaciones tácticas',
    avatar: '⚔️',
    difficulty: 5,
    stockfishConfig: {
      depth: 8,
      timeLimit: 900,
      personality: { contempt: 15, randomness: 0.02 }
    }
  },
  bot16: {
    id: 'bot16',
    name: 'Equilibrado Escudo',
    elo: 1550,
    category: 'intermedio',
    personality: 'balanced',
    style: 'universal',
    description: 'Domina tanto táctica como estrategia',
    avatar: '🛡️',
    difficulty: 5,
    stockfishConfig: {
      depth: 9,
      timeLimit: 1200,
      personality: { contempt: 0, randomness: 0.02 }
    }
  },
  bot17: {
    id: 'bot17',
    name: 'Posicional Torre',
    elo: 1600,
    category: 'intermedio',
    personality: 'patient',
    style: 'positional',
    description: 'Entiende debilidades posicionales',
    avatar: '🗼',
    difficulty: 5,
    stockfishConfig: {
      depth: 9,
      timeLimit: 1500,
      personality: { contempt: -5, randomness: 0.015 }
    }
  },
  bot18: {
    id: 'bot18',
    name: 'Dinámico Relámpago',
    elo: 1650,
    category: 'intermedio',
    personality: 'dynamic',
    style: 'attacking',
    description: 'Mantiene constante presión',
    avatar: '⚡',
    difficulty: 6,
    stockfishConfig: {
      depth: 10,
      timeLimit: 1300,
      personality: { contempt: 20, randomness: 0.01 }
    }
  },
  bot19: {
    id: 'bot19',
    name: 'Analítico Engranaje',
    elo: 1700,
    category: 'intermedio',
    personality: 'methodical',
    style: 'scientific',
    description: 'Analiza cada posición sistemáticamente',
    avatar: '⚙️',
    difficulty: 6,
    stockfishConfig: {
      depth: 10,
      timeLimit: 1800,
      personality: { contempt: -10, randomness: 0.01 }
    }
  },
  bot20: {
    id: 'bot20',
    name: 'Creativo Paleta',
    elo: 1750,
    category: 'intermedio',
    personality: 'artistic',
    style: 'creative',
    description: 'Encuentra recursos inesperados',
    avatar: '🎨',
    difficulty: 6,
    stockfishConfig: {
      depth: 11,
      timeLimit: 1600,
      personality: { contempt: 5, randomness: 0.02 }
    }
  },
  bot21: {
    id: 'bot21',
    name: 'Resistente Muralla',
    elo: 1800,
    category: 'intermedio',
    personality: 'stubborn',
    style: 'defensive',
    description: 'Nunca se rinde en posiciones difíciles',
    avatar: '🏰',
    difficulty: 6,
    stockfishConfig: {
      depth: 12,
      timeLimit: 2000,
      personality: { contempt: -20, randomness: 0.008 }
    }
  },

  // Bots Avanzados (ELO 1800-2200)
  bot22: {
    id: 'bot22',
    name: 'Avanzado Águila',
    elo: 1850,
    category: 'avanzado',
    personality: 'keen',
    style: 'aggressive',
    description: 'Ve oportunidades desde lejos',
    avatar: '🦅',
    difficulty: 7,
    stockfishConfig: {
      depth: 12,
      timeLimit: 2200,
      personality: { contempt: 15, randomness: 0.005 }
    }
  },
  bot23: {
    id: 'bot23',
    name: 'Estratégico León',
    elo: 1900,
    category: 'avanzado',
    personality: 'dominant',
    style: 'positional',
    description: 'Domina el centro y controla el juego',
    avatar: '🦁',
    difficulty: 7,
    stockfishConfig: {
      depth: 13,
      timeLimit: 2500,
      personality: { contempt: 0, randomness: 0.003 }
    }
  },
  bot24: {
    id: 'bot24',
    name: 'Táctico Serpiente',
    elo: 1950,
    category: 'avanzado',
    personality: 'cunning',
    style: 'tactical',
    description: 'Especialista en trampas y combinaciones',
    avatar: '🐍',
    difficulty: 7,
    stockfishConfig: {
      depth: 13,
      timeLimit: 2300,
      personality: { contempt: 10, randomness: 0.002 }
    }
  },
  bot25: {
    id: 'bot25',
    name: 'Calculador Búho',
    elo: 2000,
    category: 'avanzado',
    personality: 'wise',
    style: 'analytical',
    description: 'Calcula variantes muy profundas',
    avatar: '🦉',
    difficulty: 7,
    stockfishConfig: {
      depth: 14,
      timeLimit: 3000,
      personality: { contempt: -5, randomness: 0.001 }
    }
  },
  bot26: {
    id: 'bot26',
    name: 'Veloz Guepardo',
    elo: 2050,
    category: 'avanzado',
    personality: 'fast',
    style: 'blitz',
    description: 'Especialista en ajedrez rápido',
    avatar: '🐆',
    difficulty: 8,
    stockfishConfig: {
      depth: 12,
      timeLimit: 1500,
      personality: { contempt: 20, randomness: 0.002 }
    }
  },
  bot27: {
    id: 'bot27',
    name: 'Paciente Elefante',
    elo: 2100,
    category: 'avanzado',
    personality: 'patient',
    style: 'endgame',
    description: 'Especialista en finales técnicos',
    avatar: '🐘',
    difficulty: 8,
    stockfishConfig: {
      depth: 15,
      timeLimit: 4000,
      personality: { contempt: -15, randomness: 0.001 }
    }
  },
  bot28: {
    id: 'bot28',
    name: 'Feroz Tiburón',
    elo: 2150,
    category: 'avanzado',
    personality: 'ruthless',
    style: 'killer',
    description: 'No perdona ningún error',
    avatar: '🦈',
    difficulty: 8,
    stockfishConfig: {
      depth: 15,
      timeLimit: 3500,
      personality: { contempt: 25, randomness: 0.0005 }
    }
  },
  bot29: {
    id: 'bot29',
    name: 'Majestuoso Dragón',
    elo: 2200,
    category: 'avanzado',
    personality: 'powerful',
    style: 'dominant',
    description: 'Controla el juego desde el primer movimiento',
    avatar: '🐉',
    difficulty: 8,
    stockfishConfig: {
      depth: 16,
      timeLimit: 4500,
      personality: { contempt: 10, randomness: 0.0003 }
    }
  },

  // Bots Expertos (ELO 2200-2600)
  bot30: {
    id: 'bot30',
    name: 'Experto Fénix',
    elo: 2250,
    category: 'experto',
    personality: 'resilient',
    style: 'comeback',
    description: 'Se recupera de posiciones perdidas',
    avatar: '🔥🦅',
    difficulty: 9,
    stockfishConfig: {
      depth: 16,
      timeLimit: 5000,
      personality: { contempt: -10, randomness: 0.0002 }
    }
  },
  bot31: {
    id: 'bot31',
    name: 'Maestro Unicornio',
    elo: 2300,
    category: 'experto',
    personality: 'magical',
    style: 'creative',
    description: 'Encuentra jugadas mágicas',
    avatar: '🦄',
    difficulty: 9,
    stockfishConfig: {
      depth: 17,
      timeLimit: 5500,
      personality: { contempt: 5, randomness: 0.0001 }
    }
  },
  bot32: {
    id: 'bot32',
    name: 'Legendario Kraken',
    elo: 2350,
    category: 'experto',
    personality: 'mysterious',
    style: 'positional',
    description: 'Domina las profundidades del ajedrez',
    avatar: '🐙',
    difficulty: 9,
    stockfishConfig: {
      depth: 17,
      timeLimit: 6000,
      personality: { contempt: -5, randomness: 0.00005 }
    }
  },
  bot33: {
    id: 'bot33',
    name: 'Titánico Goliat',
    elo: 2400,
    category: 'experto',
    personality: 'overwhelming',
    style: 'crushing',
    description: 'Aplasta la resistencia enemiga',
    avatar: '⚡🗿',
    difficulty: 9,
    stockfishConfig: {
      depth: 18,
      timeLimit: 6500,
      personality: { contempt: 15, randomness: 0.00003 }
    }
  },
  bot34: {
    id: 'bot34',
    name: 'Cósmico Nebulosa',
    elo: 2450,
    category: 'experto',
    personality: 'transcendent',
    style: 'universal',
    description: 'Ve patrones cósmicos en el tablero',
    avatar: '🌌',
    difficulty: 9,
    stockfishConfig: {
      depth: 18,
      timeLimit: 7000,
      personality: { contempt: 0, randomness: 0.00001 }
    }
  },
  bot35: {
    id: 'bot35',
    name: 'Eterno Diamante',
    elo: 2500,
    category: 'experto',
    personality: 'perfect',
    style: 'precise',
    description: 'Precisión casi perfecta',
    avatar: '💎⭐',
    difficulty: 10,
    stockfishConfig: {
      depth: 19,
      timeLimit: 8000,
      personality: { contempt: 0, randomness: 0.000005 }
    }
  },
  bot36: {
    id: 'bot36',
    name: 'Supremo Emperador',
    elo: 2550,
    category: 'experto',
    personality: 'imperial',
    style: 'dominant',
    description: 'Gobierna el tablero con autoridad',
    avatar: '👑',
    difficulty: 10,
    stockfishConfig: {
      depth: 19,
      timeLimit: 8500,
      personality: { contempt: 10, randomness: 0.000003 }
    }
  },
  bot37: {
    id: 'bot37',
    name: 'Infinito Cosmos',
    elo: 2600,
    category: 'experto',
    personality: 'infinite',
    style: 'godlike',
    description: 'Comprensión casi divina del ajedrez',
    avatar: '♾️',
    difficulty: 10,
    stockfishConfig: {
      depth: 20,
      timeLimit: 9000,
      personality: { contempt: 0, randomness: 0.000001 }
    }
  },

  // Bots Maestros (ELO 2600-2800)
  bot38: {
    id: 'bot38',
    name: 'Maestro Alpha',
    elo: 2650,
    category: 'maestro',
    personality: 'alpha',
    style: 'complete',
    description: 'Maestría completa en todas las fases',
    avatar: 'Α',
    difficulty: 10,
    stockfishConfig: {
      depth: 20,
      timeLimit: 10000,
      personality: { contempt: 5, randomness: 0.0000005 }
    }
  },
  bot39: {
    id: 'bot39',
    name: 'Maestro Beta',
    elo: 2700,
    category: 'maestro',
    personality: 'beta',
    style: 'evolved',
    description: 'Evolución constante durante la partida',
    avatar: 'Β',
    difficulty: 10,
    stockfishConfig: {
      depth: 21,
      timeLimit: 11000,
      personality: { contempt: 0, randomness: 0.0000003 }
    }
  },
  bot40: {
    id: 'bot40',
    name: 'Maestro Gamma',
    elo: 2750,
    category: 'maestro',
    personality: 'gamma',
    style: 'penetrating',
    description: 'Penetra en las ideas más profundas',
    avatar: 'Γ',
    difficulty: 10,
    stockfishConfig: {
      depth: 22,
      timeLimit: 12000,
      personality: { contempt: -5, randomness: 0.0000001 }
    }
  },
  bot41: {
    id: 'bot41',
    name: 'Maestro Delta',
    elo: 2800,
    category: 'maestro',
    personality: 'delta',
    style: 'transformative',
    description: 'Transforma cualquier posición',
    avatar: 'Δ',
    difficulty: 10,
    stockfishConfig: {
      depth: 23,
      timeLimit: 13000,
      personality: { contempt: 0, randomness: 0.00000005 }
    }
  },

  // Super Gran Maestros (ELO 2800+)
  bot42: {
    id: 'bot42',
    name: 'Super GM Omega',
    elo: 2850,
    category: 'super_gm',
    personality: 'omega',
    style: 'ultimate',
    description: 'Cerca de la perfección absoluta',
    avatar: 'Ω',
    difficulty: 10,
    stockfishConfig: {
      depth: 24,
      timeLimit: 15000,
      personality: { contempt: 0, randomness: 0.00000001 }
    }
  },
  bot43: {
    id: 'bot43',
    name: 'Quantum Sigma',
    elo: 2900,
    category: 'super_gm',
    personality: 'quantum',
    style: 'probabilistic',
    description: 'Calcula probabilidades cuánticas',
    avatar: 'Σ',
    difficulty: 10,
    stockfishConfig: {
      depth: 25,
      timeLimit: 16000,
      personality: { contempt: 0, randomness: 0.000000005 }
    }
  },
  bot44: {
    id: 'bot44',
    name: 'Neural Phi',
    elo: 2950,
    category: 'super_gm',
    personality: 'neural',
    style: 'learning',
    description: 'Red neuronal que aprende cada jugada',
    avatar: 'Φ',
    difficulty: 10,
    stockfishConfig: {
      depth: 26,
      timeLimit: 18000,
      personality: { contempt: 0, randomness: 0.000000001 }
    }
  },
  bot45: {
    id: 'bot45',
    name: 'Singularity Psi',
    elo: 3000,
    category: 'super_gm',
    personality: 'singular',
    style: 'transcendent',
    description: 'Singularidad ajedrecística',
    avatar: 'Ψ',
    difficulty: 10,
    stockfishConfig: {
      depth: 28,
      timeLimit: 20000,
      personality: { contempt: 0, randomness: 0.0000000005 }
    }
  },

  // Bots Especiales Temáticos (5 adicionales)
  bot46: {
    id: 'bot46',
    name: 'Kasparov Legacy',
    elo: 2820,
    category: 'legendary',
    personality: 'kasparov',
    style: 'aggressive_genius',
    description: 'Emula el estilo de Garry Kasparov',
    avatar: '♔',
    difficulty: 10,
    stockfishConfig: {
      depth: 22,
      timeLimit: 12000,
      personality: { contempt: 20, randomness: 0.0000001, aggression: 1.5 }
    }
  },
  bot47: {
    id: 'bot47',
    name: 'Capablanca Elegance',
    elo: 2780,
    category: 'legendary',
    personality: 'capablanca',
    style: 'natural_genius',
    description: 'La elegancia natural de Capablanca',
    avatar: '♕',
    difficulty: 10,
    stockfishConfig: {
      depth: 20,
      timeLimit: 8000,
      personality: { contempt: -10, randomness: 0.0000002, simplicity: 1.3 }
    }
  },
  bot48: {
    id: 'bot48',
    name: 'Fischer Precision',
    elo: 2850,
    category: 'legendary',
    personality: 'fischer',
    style: 'precise_attacking',
    description: 'La precisión demoledora de Bobby Fischer',
    avatar: '♖',
    difficulty: 10,
    stockfishConfig: {
      depth: 25,
      timeLimit: 15000,
      personality: { contempt: 15, randomness: 0.00000001, precision: 1.8 }
    }
  },
  bot49: {
    id: 'bot49',
    name: 'Carlsen Intuition',
    elo: 2880,
    category: 'legendary',
    personality: 'carlsen',
    style: 'universal_champion',
    description: 'La intuición universal de Magnus Carlsen',
    avatar: '♗',
    difficulty: 10,
    stockfishConfig: {
      depth: 24,
      timeLimit: 12000,
      personality: { contempt: 5, randomness: 0.000000005, intuition: 1.6 }
    }
  },
  bot50: {
    id: 'bot50',
    name: 'Morphy Brilliance',
    elo: 2750,
    category: 'legendary',
    personality: 'morphy',
    style: 'romantic_genius',
    description: 'El genio romántico de Paul Morphy',
    avatar: '♘',
    difficulty: 10,
    stockfishConfig: {
      depth: 18,
      timeLimit: 8000,
      personality: { contempt: 25, randomness: 0.0000005, brilliance: 1.7 }
    }
  },

  // Bots Experimentales (5 adicionales para completar 55)
  bot51: {
    id: 'bot51',
    name: 'AlphaZero Spirit',
    elo: 3100,
    category: 'experimental',
    personality: 'alphazero',
    style: 'selflearning',
    description: 'Basado en aprendizaje por refuerzo',
    avatar: '🤖',
    difficulty: 10,
    stockfishConfig: {
      depth: 30,
      timeLimit: 25000,
      personality: { contempt: 0, randomness: 0, selfplay: true }
    }
  },
  bot52: {
    id: 'bot52',
    name: 'Deep Blue Echo',
    elo: 2800,
    category: 'experimental',
    personality: 'computer',
    style: 'pure_calculation',
    description: 'Cálculo puro como Deep Blue',
    avatar: '💻',
    difficulty: 10,
    stockfishConfig: {
      depth: 25,
      timeLimit: 20000,
      personality: { contempt: 0, randomness: 0, brutforce: true }
    }
  },
  bot53: {
    id: 'bot53',
    name: 'Leela Wisdom',
    elo: 3050,
    category: 'experimental',
    personality: 'neural',
    style: 'pattern_recognition',
    description: 'Reconocimiento de patrones avanzado',
    avatar: '🧠',
    difficulty: 10,
    stockfishConfig: {
      depth: 28,
      timeLimit: 22000,
      personality: { contempt: 0, randomness: 0.0000000001, neural: true }
    }
  },
  bot54: {
    id: 'bot54',
    name: 'Quantum Chess',
    elo: 3200,
    category: 'experimental',
    personality: 'quantum',
    style: 'superposition',
    description: 'Utiliza mecánica cuántica para evaluar',
    avatar: '⚛️',
    difficulty: 10,
    stockfishConfig: {
      depth: 35,
      timeLimit: 30000,
      personality: { contempt: 0, randomness: 0, quantum: true }
    }
  },
  bot55: {
    id: 'bot55',
    name: 'Infinity Engine',
    elo: 3500,
    category: 'experimental',
    personality: 'infinite',
    style: 'perfect',
    description: 'Motor teóricamente perfecto',
    avatar: '∞',
    difficulty: 10,
    stockfishConfig: {
      depth: 50,
      timeLimit: 60000,
      personality: { contempt: 0, randomness: 0, perfect: true }
    }
  }
};

// 6 IAs Principales especializadas
export const MainAIs = {
  humanmind: {
    id: 'humanmind',
    name: 'HumanMind',
    emoji: '🧠',
    category: 'main_ai',
    description: 'Analiza partidas como humano. Explica jugadas en lenguaje natural. Compatible con partidas importadas de Chess.com, Lichess y PGN.',
    specialties: ['human_analysis', 'natural_language', 'pattern_explanation'],
    capabilities: {
      analyzeGame: true,
      suggestMoves: true,
      explainMistakes: true,
      humanLikeThinking: true,
      importPGN: true
    }
  },
  observer: {
    id: 'observer',
    name: 'Observer',
    emoji: '👀',
    category: 'main_ai',
    description: 'Supervisa partidas en vivo. Detecta errores (blunders) y oportunidades. Marca jugadas críticas en el tablero interactivo.',
    specialties: ['live_analysis', 'error_detection', 'critical_moments'],
    capabilities: {
      liveMonitoring: true,
      blunderDetection: true,
      opportunitySpotting: true,
      criticalMoments: true,
      realTimeEvaluation: true
    }
  },
  stratego: {
    id: 'stratego',
    name: 'Stratego',
    emoji: '♟️',
    category: 'main_ai',
    description: 'Sugiere planes estratégicos a mediano plazo. Recomienda estructuras de peones, ataques y defensas.',
    specialties: ['strategic_planning', 'pawn_structure', 'long_term_plans'],
    capabilities: {
      strategicPlanning: true,
      pawnStructureAnalysis: true,
      attackPlanning: true,
      defensiveSetups: true,
      mediumTermPlans: true
    }
  },
  matchmaker: {
    id: 'matchmaker',
    name: 'MatchMaker',
    emoji: '🔗',
    category: 'main_ai',
    description: 'Gestiona emparejamiento automático y personalizado. Filtra rivales por ELO, modalidad y conexión.',
    specialties: ['matchmaking', 'elo_balancing', 'connection_optimization'],
    capabilities: {
      autoMatchmaking: true,
      eloBalancing: true,
      modalityFiltering: true,
      connectionOptimization: true,
      personalizedMatching: true
    }
  },
  regulus: {
    id: 'regulus',
    name: 'Regulus',
    emoji: '📏',
    category: 'main_ai',
    description: 'Árbitro oficial del sistema. Valida reglas en todos los modos, incluidas variantes como horda, atómico, etc. Evita trampas y movimientos ilegales.',
    specialties: ['rule_validation', 'anti_cheat', 'variant_rules'],
    capabilities: {
      ruleValidation: true,
      anticheatDetection: true,
      variantRules: true,
      illegalMoveDetection: true,
      fairPlayEnforcement: true
    }
  },
  visualis3d: {
    id: 'visualis3d',
    name: 'Visualis3D',
    emoji: '🎥',
    category: 'main_ai',
    description: 'Controla los gráficos 3D. Permite ver dentro de las piezas y rotar la cámara. Maneja animaciones y efectos visuales.',
    specialties: ['3d_graphics', 'camera_control', 'visual_effects'],
    capabilities: {
      graphics3D: true,
      cameraControl: true,
      pieceInspection: true,
      visualEffects: true,
      animationControl: true
    }
  }
};

// Categorías de bots para organización
export const BotCategories = {
  principiante: {
    name: 'Principiante',
    description: 'Perfectos para empezar a jugar',
    eloRange: '600-1000',
    color: '#4CAF50',
    bots: Object.values(StockfishBots).filter(bot => bot.category === 'principiante')
  },
  amateur: {
    name: 'Amateur',
    description: 'Para jugadores casuales',
    eloRange: '1000-1400',
    color: '#2196F3',
    bots: Object.values(StockfishBots).filter(bot => bot.category === 'amateur')
  },
  intermedio: {
    name: 'Intermedio',
    description: 'Nivel intermedio sólido',
    eloRange: '1400-1800',
    color: '#FF9800',
    bots: Object.values(StockfishBots).filter(bot => bot.category === 'intermedio')
  },
  avanzado: {
    name: 'Avanzado',
    description: 'Para jugadores experimentados',
    eloRange: '1800-2200',
    color: '#9C27B0',
    bots: Object.values(StockfishBots).filter(bot => bot.category === 'avanzado')
  },
  experto: {
    name: 'Experto',
    description: 'Nivel de club fuerte',
    eloRange: '2200-2600',
    color: '#F44336',
    bots: Object.values(StockfishBots).filter(bot => bot.category === 'experto')
  },
  maestro: {
    name: 'Maestro',
    description: 'Nivel de maestro',
    eloRange: '2600-2800',
    color: '#795548',
    bots: Object.values(StockfishBots).filter(bot => bot.category === 'maestro')
  },
  super_gm: {
    name: 'Super Gran Maestro',
    description: 'Elite mundial',
    eloRange: '2800+',
    color: '#607D8B',
    bots: Object.values(StockfishBots).filter(bot => bot.category === 'super_gm')
  },
  legendary: {
    name: 'Legendarios',
    description: 'Basados en grandes maestros',
    eloRange: '2750-2880',
    color: '#FFD700',
    bots: Object.values(StockfishBots).filter(bot => bot.category === 'legendary')
  },
  experimental: {
    name: 'Experimentales',
    description: 'Tecnología avanzada',
    eloRange: '2800-3500',
    color: '#E91E63',
    bots: Object.values(StockfishBots).filter(bot => bot.category === 'experimental')
  },
  main_ai: {
    name: 'IAs Principales',
    description: 'Las 6 IAs especializadas',
    eloRange: 'Variable',
    color: '#3F51B5',
    bots: Object.values(MainAIs)
  }
};

// Función para obtener bot por ID
export const getBotById = (id) => {
  return StockfishBots[id] || MainAIs[id] || null;
};

// Función para obtener bots por categoría
export const getBotsByCategory = (category) => {
  return BotCategories[category]?.bots || [];
};

// Función para obtener bot recomendado por ELO del jugador
export const getRecommendedBot = (playerElo) => {
  const tolerance = 100;
  const availableBots = Object.values(StockfishBots).filter(bot => 
    Math.abs(bot.elo - playerElo) <= tolerance
  );
  
  if (availableBots.length === 0) {
    // Si no hay bots en el rango, devolver el más cercano
    return Object.values(StockfishBots).reduce((closest, bot) => 
      Math.abs(bot.elo - playerElo) < Math.abs(closest.elo - playerElo) ? bot : closest
    );
  }
  
  // Devolver uno aleatorio del rango
  return availableBots[Math.floor(Math.random() * availableBots.length)];
};

// Función para buscar bots
export const searchBots = (query) => {
  const searchTerm = query.toLowerCase();
  const allBots = [...Object.values(StockfishBots), ...Object.values(MainAIs)];
  
  return allBots.filter(bot => 
    bot.name.toLowerCase().includes(searchTerm) ||
    bot.description.toLowerCase().includes(searchTerm) ||
    bot.style.toLowerCase().includes(searchTerm) ||
    bot.personality.toLowerCase().includes(searchTerm)
  );
};

export default {
  StockfishBots,
  MainAIs,
  BotCategories,
  getBotById,
  getBotsByCategory,
  getRecommendedBot,
  searchBots
};