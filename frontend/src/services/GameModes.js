// AjedrezTorns - Sistema de 55 Modos de Juego Únicos
// Distribuidos en 5 categorías: Clásico, Especial, Torneo, Único, Entrenamiento

// CATEGORÍA CLÁSICA (11 modos)
const ClassicModes = {
  classical: {
    id: 'classical',
    name: 'Clásico',
    category: 'classic',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 1800, increment: 30 },
    description: 'Ajedrez tradicional con tiempo estándar',
    rules: 'standard'
  },
  blitz: {
    id: 'blitz',
    name: 'Blitz',
    category: 'classic',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 300, increment: 0 },
    description: 'Partidas rápidas de 5 minutos',
    rules: 'standard'
  },
  bullet: {
    id: 'bullet',
    name: 'Bullet',
    category: 'classic',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 60, increment: 0 },
    description: 'Partidas ultrarrápidas de 1 minuto',
    rules: 'standard'
  },
  rapid: {
    id: 'rapid',
    name: 'Rápidas',
    category: 'classic',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 900, increment: 15 },
    description: 'Partidas rápidas de 15 minutos',
    rules: 'standard'
  },
  daily: {
    id: 'daily',
    name: 'Diario',
    category: 'classic',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 86400, increment: 0 },
    description: 'Una jugada por día',
    rules: 'standard'
  },
  correspondence: {
    id: 'correspondence',
    name: 'Correspondencia',
    category: 'classic',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 259200, increment: 0 },
    description: 'Partidas por correspondencia (3 días por jugada)',
    rules: 'standard'
  },
  unlimited: {
    id: 'unlimited',
    name: 'Sin Límite',
    category: 'classic',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 0, increment: 0 },
    description: 'Sin límite de tiempo',
    rules: 'standard'
  },
  fischer: {
    id: 'fischer',
    name: 'Fischer Random',
    category: 'classic',
    boardType: 'fischer',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 900, increment: 15 },
    description: 'Posición inicial aleatoria',
    rules: 'fischer',
    specialElements: { randomStartPosition: true }
  },
  crazyhouse: {
    id: 'crazyhouse',
    name: 'Crazyhouse',
    category: 'classic',
    boardType: 'crazyhouse',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 300, increment: 3 },
    description: 'Piezas capturadas pueden volver al tablero',
    rules: 'crazyhouse',
    specialElements: { dropCaptures: true }
  },
  threeCheck: {
    id: 'threeCheck',
    name: 'Tres Jaques',
    category: 'classic',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 300, increment: 3 },
    description: 'Gana quien dé tres jaques',
    rules: 'threeCheck',
    specialElements: { checkCounter: true }
  },
  suicide: {
    id: 'suicide',
    name: 'Suicidio',
    category: 'classic',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 300, increment: 3 },
    description: 'Objetivo: perder todas las piezas',
    rules: 'suicide',
    specialElements: { reversedGoal: true }
  }
};

// CATEGORÍA ESPECIAL (11 modos)
const SpecialModes = {
  atomic: {
    id: 'atomic',
    name: 'Atómico',
    category: 'special',
    boardType: 'atomic',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 300, increment: 3 },
    description: 'Las capturas causan explosiones',
    rules: 'atomic',
    specialElements: { explosions: true }
  },
  blindfolded: {
    id: 'blindfolded',
    name: 'A Ciegas',
    category: 'special',
    boardType: 'hidden',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 1800, increment: 0 },
    description: 'Tablero oculto, juega de memoria',
    rules: 'blindfolded',
    specialElements: { hiddenBoard: true }
  },
  fogOfWar: {
    id: 'fogOfWar',
    name: 'Niebla de Guerra',
    category: 'special',
    boardType: 'fog',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 600, increment: 5 },
    description: 'Solo ves las casillas que tus piezas pueden alcanzar',
    rules: 'fogOfWar',
    specialElements: { limitedVision: true }
  },
  horde: {
    id: 'horde',
    name: 'Horda',
    category: 'special',
    boardType: 'horde',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 300, increment: 3 },
    description: 'Blancas tienen 36 peones vs piezas normales negras',
    rules: 'horde',
    specialElements: { asymmetricStart: true }
  },
  racing: {
    id: 'racing',
    name: 'Carrera de Reyes',
    category: 'special',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 300, increment: 3 },
    description: 'Gana el primer rey que llegue al otro lado',
    rules: 'racing',
    specialElements: { kingRace: true }
  },
  antichess: {
    id: 'antichess',
    name: 'Antiajedrez',
    category: 'special',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 300, increment: 3 },
    description: 'Objetivo: perder todas las piezas o quedar sin movimientos',
    rules: 'antichess',
    specialElements: { reversedGoal: true, forcedCaptures: true }
  },
  monster: {
    id: 'monster',
    name: 'Monstruo',
    category: 'special',
    boardType: 'monster',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 300, increment: 3 },
    description: 'Un jugador con piezas extra vs jugador normal',
    rules: 'monster',
    specialElements: { extraPieces: true }
  },
  upside: {
    id: 'upside',
    name: 'Cabeza Abajo',
    category: 'special',
    boardType: 'upside',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 300, increment: 3 },
    description: 'Tablero invertido 180 grados',
    rules: 'upside',
    specialElements: { flippedBoard: true }
  },
  placement: {
    id: 'placement',
    name: 'Colocación',
    category: 'special',
    boardType: 'placement',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 600, increment: 5 },
    description: 'Primero colocas tus piezas, luego juegas',
    rules: 'placement',
    specialElements: { customSetup: true }
  },
  relay: {
    id: 'relay',
    name: 'Relevo',
    category: 'special',
    boardType: 'relay',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 180, increment: 2 },
    description: 'Equipos de 4 jugadores se turnan cada jugada',
    rules: 'relay',
    specialElements: { teamPlay: true }
  },
  progressive: {
    id: 'progressive',
    name: 'Progresivo',
    category: 'special',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 600, increment: 5 },
    description: 'Cada turno puedes hacer más movimientos',
    rules: 'progressive',
    specialElements: { multipleMovesPerTurn: true }
  }
};

// CATEGORÍA TORNEO (11 modos)
const TournamentModes = {
  swissTournament: {
    id: 'swissTournament',
    name: 'Torneo Suizo',
    category: 'tournament',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 900, increment: 15 },
    description: 'Sistema suizo de emparejamiento',
    rules: 'tournament',
    specialElements: { swissSystem: true, rounds: 7 }
  },
  roundRobin: {
    id: 'roundRobin',
    name: 'Todos contra Todos',
    category: 'tournament',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 900, increment: 15 },
    description: 'Cada jugador juega contra todos los demás',
    rules: 'tournament',
    specialElements: { roundRobin: true }
  },
  knockout: {
    id: 'knockout',
    name: 'Eliminación Directa',
    category: 'tournament',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 600, increment: 10 },
    description: 'Eliminación directa, pierdes y sales',
    rules: 'tournament',
    specialElements: { elimination: true }
  },
  arena: {
    id: 'arena',
    name: 'Arena',
    category: 'tournament',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 180, increment: 2 },
    description: 'Torneo continuo por puntos en tiempo limitado',
    rules: 'tournament',
    specialElements: { arena: true, duration: 60 }
  },
  teamBattle: {
    id: 'teamBattle',
    name: 'Batalla de Equipos',
    category: 'tournament',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 300, increment: 3 },
    description: 'Equipos compiten entre sí',
    rules: 'tournament',
    specialElements: { teamBattle: true, teamSize: 8 }
  },
  simultaneous: {
    id: 'simultaneous',
    name: 'Simultáneas',
    category: 'tournament',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 1800, increment: 0 },
    description: 'Un maestro juega contra múltiples oponentes',
    rules: 'tournament',
    specialElements: { oneVsMany: true }
  },
  thematic: {
    id: 'thematic',
    name: 'Temático',
    category: 'tournament',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 900, increment: 15 },
    description: 'Todas las partidas empiezan con la misma apertura',
    rules: 'tournament',
    specialElements: { fixedOpening: true }
  },
  blitzTourney: {
    id: 'blitzTourney',
    name: 'Torneo Blitz',
    category: 'tournament',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 300, increment: 0 },
    description: 'Torneo de partidas rápidas',
    rules: 'tournament',
    specialElements: { fastPaced: true }
  },
  bulletTourney: {
    id: 'bulletTourney',
    name: 'Torneo Bullet',
    category: 'tournament',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 60, increment: 0 },
    description: 'Torneo de partidas ultrarrápidas',
    rules: 'tournament',
    specialElements: { ultraFast: true }
  },
  titled: {
    id: 'titled',
    name: 'Solo Titulados',
    category: 'tournament',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 900, increment: 15 },
    description: 'Solo para jugadores con título FIDE',
    rules: 'tournament',
    specialElements: { titleRequired: true }
  },
  lichessArena: {
    id: 'lichessArena',
    name: 'Arena Estilo Lichess',
    category: 'tournament',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 300, increment: 3 },
    description: 'Sistema de puntos con streaks y berserks',
    rules: 'tournament',
    specialElements: { streaks: true, berserks: true }
  }
};

// CATEGORÍA ÚNICO (11 modos)
const UniqueModes = {
  speedChessRandom: {
    id: 'speedChessRandom',
    name: 'Speed Chess Random',
    category: 'unique',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 180, increment: 0 },
    description: 'Tiempo aleatorio entre 1-3 minutos',
    rules: 'standard',
    specialElements: { randomTimeControl: true }
  },
  chessPuzzleBattle: {
    id: 'chessPuzzleBattle',
    name: 'Batalla de Puzzles',
    category: 'unique',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 300, increment: 0 },
    description: 'Competición de resolución de puzzles',
    rules: 'puzzle',
    specialElements: { puzzleMode: true }
  },
  powerUps: {
    id: 'powerUps',
    name: 'Power-Ups',
    category: 'unique',
    boardType: 'powerup',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 600, increment: 5 },
    description: 'Casillas especiales dan poderes a las piezas',
    rules: 'powerups',
    specialElements: { specialSquares: true, powerups: true }
  },
  timeOdds: {
    id: 'timeOdds',
    name: 'Ventaja de Tiempo',
    category: 'unique',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 600, increment: 0 },
    description: 'Un jugador tiene más tiempo que el otro',
    rules: 'timeOdds',
    specialElements: { asymmetricTime: true }
  },
  materialOdds: {
    id: 'materialOdds',
    name: 'Ventaja Material',
    category: 'unique',
    boardType: 'odds',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 900, increment: 15 },
    description: 'Un jugador empieza sin algunas piezas',
    rules: 'materialOdds',
    specialElements: { asymmetricMaterial: true }
  },
  survival: {
    id: 'survival',
    name: 'Supervivencia',
    category: 'unique',
    boardType: 'survival',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 300, increment: 0 },
    description: 'Aguanta el mayor tiempo posible contra múltiples oponentes',
    rules: 'survival',
    specialElements: { multipleOpponents: true }
  },
  mystery: {
    id: 'mystery',
    name: 'Misterio',
    category: 'unique',
    boardType: 'mystery',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 600, increment: 5 },
    description: 'Las piezas del oponente están ocultas hasta que se mueven',
    rules: 'mystery',
    specialElements: { hiddenPieces: true }
  },
  escalating: {
    id: 'escalating',
    name: 'Escalada',
    category: 'unique',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 60, increment: 1 },
    description: 'El tiempo aumenta con cada jugada',
    rules: 'escalating',
    specialElements: { increasingTime: true }
  },
  puzzle: {
    id: 'puzzle',
    name: 'Resolver Puzzles',
    category: 'unique',
    boardType: 'puzzle',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 0, increment: 0 },
    description: 'Resuelve puzzles tácticos de diferentes niveles',
    rules: 'puzzle',
    specialElements: { puzzleSolving: true }
  },
  cooperative: {
    id: 'cooperative',
    name: 'Cooperativo',
    category: 'unique',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 1800, increment: 0 },
    description: 'Dos jugadores cooperan para lograr jaque mate',
    rules: 'cooperative',
    specialElements: { cooperation: true }
  },
  randomMover: {
    id: 'randomMover',
    name: 'Movimiento Aleatorio',
    category: 'unique',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 300, increment: 3 },
    description: 'Cada 5 jugadas se hace un movimiento aleatorio',
    rules: 'randomMover',
    specialElements: { randomMoves: true }
  }
};

// CATEGORÍA ENTRENAMIENTO (11 modos)
const TrainingModes = {
  tacticalTraining: {
    id: 'tacticalTraining',
    name: 'Entrenamiento Táctico',
    category: 'training',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 300, increment: 0 },
    description: 'Resolver ejercicios de jaque mate en 1, 2 o 3 movimientos',
    rules: 'tactical',
    specialElements: { matePuzzles: true }
  },
  dailyPuzzle: {
    id: 'dailyPuzzle',
    name: 'Puzzle del Día',
    category: 'training',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 600, increment: 0 },
    description: 'Un problema nuevo diario con ranking',
    rules: 'dailyPuzzle',
    specialElements: { dailyChallenge: true, ranking: true }
  },
  learningMode: {
    id: 'learningMode',
    name: 'Modo Aprendizaje',
    category: 'training',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 0, increment: 0 },
    description: 'Explicación automática de errores y sugerencias',
    rules: 'learning',
    specialElements: { autoExplanation: true, suggestions: true }
  },
  analysisMode: {
    id: 'analysisMode',
    name: 'Modo Análisis',
    category: 'training',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 0, increment: 0 },
    description: 'Ver jugadas alternativas con evaluación de Stockfish',
    rules: 'analysis',
    specialElements: { stockfishAnalysis: true, alternativeMoves: true }
  },
  historical: {
    id: 'historical',
    name: 'Modo Histórico',
    category: 'training',
    boardType: 'historical',
    boardSize: '8x8',
    pieceColors: { white: '#D4AF37', black: '#4B3621' },
    timeControl: { initial: 0, increment: 0 },
    description: 'Recrear partidas famosas (ej. Kasparov vs Deep Blue)',
    rules: 'historical',
    specialElements: { famousGames: true, historicalPieces: true }
  },
  didactic: {
    id: 'didactic',
    name: 'Modo Didáctico',
    category: 'training',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 0, increment: 0 },
    description: 'Explica jugada por jugada qué sucede y por qué',
    rules: 'didactic',
    specialElements: { explanations: true, teaching: true }
  },
  childMode: {
    id: 'childMode',
    name: 'Modo Infantil',
    category: 'training',
    boardType: 'simplified',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 900, increment: 0 },
    description: 'Solo con reyes, damas y peones para simplificar',
    rules: 'simplified',
    specialElements: { simplifiedPieces: true }
  },
  endgameTraining: {
    id: 'endgameTraining',
    name: 'Entrenamiento de Finales',
    category: 'training',
    boardType: 'endgame',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 600, increment: 10 },
    description: 'Practica finales específicos (Rey+Torre vs Rey, etc.)',
    rules: 'endgame',
    specialElements: { endgamePositions: true }
  },
  openingTraining: {
    id: 'openingTraining',
    name: 'Entrenamiento de Aperturas',
    category: 'training',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 300, increment: 3 },
    description: 'Practica aperturas específicas con retroalimentación',
    rules: 'opening',
    specialElements: { openingBook: true, feedback: true }
  },
  speedTraining: {
    id: 'speedTraining',
    name: 'Entrenamiento de Velocidad',
    category: 'training',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 30, increment: 0 },
    description: 'Mejora tu velocidad de cálculo',
    rules: 'speed',
    specialElements: { speedFocus: true }
  },
  masterClass: {
    id: 'masterClass',
    name: 'Clase Magistral',
    category: 'training',
    boardType: 'standard',
    boardSize: '8x8',
    pieceColors: { white: '#FFFFFF', black: '#000000' },
    timeControl: { initial: 0, increment: 0 },
    description: 'Aprende de las partidas de grandes maestros',
    rules: 'masterclass',
    specialElements: { masterGames: true, annotations: true }
  }
};

// Exportar todos los modos consolidados
export const AllGameModes = {
  ...ClassicModes,
  ...SpecialModes,
  ...TournamentModes,
  ...UniqueModes,
  ...TrainingModes
};

// Categorías organizadas
export const GameModeCategories = {
  classic: {
    name: 'Clásico',
    description: 'Modos tradicionales de ajedrez',
    icon: '♔',
    color: '#2E7D32',
    modes: Object.values(ClassicModes)
  },
  special: {
    name: 'Especial',
    description: 'Variantes con reglas modificadas',
    icon: '⚡',
    color: '#7B1FA2',
    modes: Object.values(SpecialModes)
  },
  tournament: {
    name: 'Torneo',
    description: 'Modos competitivos organizados',
    icon: '🏆',
    color: '#F57C00',
    modes: Object.values(TournamentModes)
  },
  unique: {
    name: 'Único',
    description: 'Modos exclusivos de la plataforma',
    icon: '🎯',
    color: '#1976D2',
    modes: Object.values(UniqueModes)
  },
  training: {
    name: 'Entrenamiento',
    description: 'Modos para mejorar habilidades',
    icon: '📚',
    color: '#388E3C',
    modes: Object.values(TrainingModes)
  }
};

// Funciones de utilidad
export const getGameModeById = (id) => {
  return AllGameModes[id] || null;
};

export const getGameModesByCategory = (category) => {
  return GameModeCategories[category]?.modes || [];
};

export const getRandomGameMode = (category = null) => {
  const modes = category ? getGameModesByCategory(category) : Object.values(AllGameModes);
  return modes[Math.floor(Math.random() * modes.length)];
};

export const searchGameModes = (query) => {
  const searchTerm = query.toLowerCase();
  return Object.values(AllGameModes).filter(mode => 
    mode.name.toLowerCase().includes(searchTerm) ||
    mode.description.toLowerCase().includes(searchTerm) ||
    mode.category.toLowerCase().includes(searchTerm)
  );
};

// Verificación de integridad (55 modos exactos)
export const getTotalModeCount = () => {
  return Object.keys(AllGameModes).length;
};

export const getCategoryModeCount = () => {
  return {
    classic: Object.keys(ClassicModes).length,
    special: Object.keys(SpecialModes).length,
    tournament: Object.keys(TournamentModes).length,
    unique: Object.keys(UniqueModes).length,
    training: Object.keys(TrainingModes).length,
    total: getTotalModeCount()
  };
};

export default {
  AllGameModes,
  GameModeCategories,
  ClassicModes,
  SpecialModes,
  TournamentModes,
  UniqueModes,
  TrainingModes,
  getGameModeById,
  getGameModesByCategory,
  getRandomGameMode,
  searchGameModes,
  getTotalModeCount,
  getCategoryModeCount
};