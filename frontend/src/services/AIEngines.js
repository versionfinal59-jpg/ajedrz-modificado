// Sistema de Motores de IA - Registro completo para AjedrezTorns
import { StockfishBots, MainAIs, BotCategories, getBotById, getRecommendedBot } from './BotsSystem.js';

// Registro de motores disponibles
export const EngineRegistry = {
  // Motor principal Stockfish (usado por los 55 bots)
  stockfish: {
    key: 'stockfish',
    name: 'Stockfish',
    type: 'chess_engine',
    description: 'Motor de ajedrez open source más fuerte del mundo',
    implementation: 'stockfish-controller',
    configurable: true,
    supportedFeatures: {
      depth: true,
      timeLimit: true,
      skill: true,
      contempt: true,
      randomness: true,
      multiPV: true,
      threads: true
    }
  },

  // 6 IAs principales especializadas
  humanmind: {
    key: 'humanmind',
    name: 'HumanMind',
    type: 'analysis_ai',
    description: 'IA que analiza como humano y explica en lenguaje natural',
    implementation: 'humanmind-ai',
    configurable: false,
    supportedFeatures: {
      humanAnalysis: true,
      naturalLanguage: true,
      explainMoves: true,
      patternRecognition: true
    }
  },

  observer: {
    key: 'observer',
    name: 'Observer',
    type: 'monitoring_ai',
    description: 'IA supervisora que detecta errores y oportunidades en tiempo real',
    implementation: 'observer-ai',
    configurable: false,
    supportedFeatures: {
      liveMonitoring: true,
      errorDetection: true,
      opportunitySpotting: true,
      realTimeEvaluation: true
    }
  },

  stratego: {
    key: 'stratego',
    name: 'Stratego',
    type: 'strategic_ai',
    description: 'IA especializada en planificación estratégica a mediano plazo',
    implementation: 'stratego-ai',
    configurable: false,
    supportedFeatures: {
      strategicPlanning: true,
      pawnStructureAnalysis: true,
      longTermPlans: true,
      positionEvaluation: true
    }
  },

  matchmaker: {
    key: 'matchmaker',
    name: 'MatchMaker',
    type: 'matchmaking_ai',
    description: 'IA que gestiona emparejamiento inteligente de jugadores',
    implementation: 'matchmaker-ai',
    configurable: true,
    supportedFeatures: {
      eloBalancing: true,
      skillMatching: true,
      connectionOptimization: true,
      personalizedMatching: true
    }
  },

  regulus: {
    key: 'regulus',
    name: 'Regulus',
    type: 'arbitration_ai',
    description: 'IA árbitro que valida reglas y previene trampas',
    implementation: 'regulus-ai',
    configurable: false,
    supportedFeatures: {
      ruleValidation: true,
      anticheatDetection: true,
      variantRules: true,
      fairPlayEnforcement: true
    }
  },

  visualis3d: {
    key: 'visualis3d',
    name: 'Visualis3D',
    type: 'visual_ai',
    description: 'IA que controla gráficos 3D y efectos visuales',
    implementation: 'visualis3d-ai',
    configurable: true,
    supportedFeatures: {
      graphics3D: true,
      cameraControl: true,
      visualEffects: true,
      animationControl: true
    }
  },

  // Motores legacy (compatibilidad hacia atrás)
  agresor: {
    key: 'agresor',
    name: 'Agresor',
    type: 'legacy_ai',
    description: 'IA agresiva legacy',
    implementation: 'legacy-ai',
    configurable: false,
    supportedFeatures: { aggressive: true }
  },

  aleatoria: {
    key: 'aleatoria',
    name: 'Aleatoria',
    type: 'legacy_ai',
    description: 'IA aleatoria legacy',
    implementation: 'legacy-ai',
    configurable: false,
    supportedFeatures: { random: true }
  },

  aperturus: {
    key: 'aperturus',
    name: 'Aperturus',
    type: 'legacy_ai',
    description: 'IA de aperturas legacy',
    implementation: 'legacy-ai',
    configurable: false,
    supportedFeatures: { openings: true }
  },

  creativo: {
    key: 'creativo',
    name: 'Creativo',
    type: 'legacy_ai',
    description: 'IA creativa legacy',
    implementation: 'legacy-ai',
    configurable: false,
    supportedFeatures: { creative: true }
  },

  defensor: {
    key: 'defensor',
    name: 'Defensor',
    type: 'legacy_ai',
    description: 'IA defensiva legacy',
    implementation: 'legacy-ai',
    configurable: false,
    supportedFeatures: { defensive: true }
  },

  humanoide: {
    key: 'humanoide',
    name: 'Humanoide',
    type: 'legacy_ai',
    description: 'IA humanoide legacy',
    implementation: 'legacy-ai',
    configurable: false,
    supportedFeatures: { humanlike: true }
  },

  llm: {
    key: 'llm',
    name: 'LLM',
    type: 'legacy_ai',
    description: 'IA de lenguaje legacy',
    implementation: 'legacy-ai',
    configurable: false,
    supportedFeatures: { language: true }
  },

  posicional: {
    key: 'posicional',
    name: 'Posicional',
    type: 'legacy_ai',
    description: 'IA posicional legacy',
    implementation: 'legacy-ai',
    configurable: false,
    supportedFeatures: { positional: true }
  },

  stocky: {
    key: 'stocky',
    name: 'Stocky',
    type: 'legacy_ai',
    description: 'IA tradicional legacy',
    implementation: 'legacy-ai',
    configurable: false,
    supportedFeatures: { traditional: true }
  },

  stylo: {
    key: 'stylo',
    name: 'Stylo',
    type: 'legacy_ai',
    description: 'IA adaptativa legacy',
    implementation: 'legacy-ai',
    configurable: false,
    supportedFeatures: { adaptive: true }
  },

  tactix: {
    key: 'tactix',
    name: 'Tactix',
    type: 'legacy_ai',
    description: 'IA táctica legacy',
    implementation: 'legacy-ai',
    configurable: false,
    supportedFeatures: { tactical: true }
  }
};

// Motores organizados por tipo
export const EnginesByType = {
  chess_engine: [EngineRegistry.stockfish],
  main_ai: [
    EngineRegistry.humanmind,
    EngineRegistry.observer,
    EngineRegistry.stratego,
    EngineRegistry.matchmaker,
    EngineRegistry.regulus,
    EngineRegistry.visualis3d
  ],
  legacy_ai: Object.values(EngineRegistry).filter(engine => engine.type === 'legacy_ai')
};

// Funciones de utilidad para motores
export const getEngineByKey = (engineKey) => {
  return EngineRegistry[engineKey] || null;
};

export const getEnginesByType = (type) => {
  return Object.values(EngineRegistry).filter(engine => engine.type === type);
};

export const getConfigurableEngines = () => {
  return Object.values(EngineRegistry).filter(engine => engine.configurable);
};

// Funciones para integración con sistema de bots
export const getEngineForBot = (botId) => {
  const bot = getBotById(botId);
  if (!bot) return null;
  
  return getEngineByKey(bot.engineKey);
};

export const getBotsByEngine = (engineKey) => {
  const allBots = [...Object.values(StockfishBots), ...Object.values(MainAIs)];
  return allBots.filter(bot => bot.engineKey === engineKey);
};

// Funciones de recomendación
export const getAIRecommendation = (playerElo, engineType = 'chess_engine') => {
  if (engineType === 'chess_engine' && playerElo && typeof playerElo === 'number') {
    return getRecommendedBot(playerElo);
  }
  
  // Para otros tipos, devolver una IA principal aleatoria
  const mainAIKeys = ['humanmind', 'observer', 'stratego'];
  const randomKey = mainAIKeys[Math.floor(Math.random() * mainAIKeys.length)];
  return getBotById(randomKey);
};

export const getRandomEngine = (type = null) => {
  const engines = type ? getEnginesByType(type) : Object.values(EngineRegistry);
  return engines[Math.floor(Math.random() * engines.length)];
};

// Verificación de integridad del sistema
export const validateEngineIntegrity = () => {
  const results = {
    totalEngines: Object.keys(EngineRegistry).length,
    stockfishBots: getBotsByEngine('stockfish').length,
    mainAIs: Object.values(MainAIs).length,
    legacyEngines: getEnginesByType('legacy_ai').length,
    issues: []
  };

  // Verificar que todos los bots tienen engineKey válida
  const allBots = [...Object.values(StockfishBots), ...Object.values(MainAIs)];
  allBots.forEach(bot => {
    if (!getEngineByKey(bot.engineKey)) {
      results.issues.push(`Bot ${bot.id} tiene engineKey inválida: ${bot.engineKey}`);
    }
  });

  // Verificar conteos esperados
  if (results.stockfishBots !== 55) {
    results.issues.push(`Se esperaban 55 bots de Stockfish, se encontraron ${results.stockfishBots}`);
  }

  if (results.mainAIs !== 6) {
    results.issues.push(`Se esperaban 6 IAs principales, se encontraron ${results.mainAIs}`);
  }

  return results;
};

// Exportaciones para compatibilidad
export { StockfishBots, MainAIs, BotCategories, getBotById };

// Exportación principal
export default {
  EngineRegistry,
  EnginesByType,
  getEngineByKey,
  getEnginesByType,
  getConfigurableEngines,
  getEngineForBot,
  getBotsByEngine,
  getAIRecommendation,
  getRandomEngine,
  validateEngineIntegrity,
  StockfishBots,
  MainAIs,
  BotCategories,
  getBotById
};