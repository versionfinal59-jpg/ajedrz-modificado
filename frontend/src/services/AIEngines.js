// Sistema completo de IAs - Integración con BotsSystem
import { StockfishBots, MainAIs, BotCategories, getBotById, getRecommendedBot } from './BotsSystem.js';

// Motores de IA existentes (compatibilidad hacia atrás)
const LegacyEngines = {
  agresor: { name: "Agresor", description: "IA agresiva", difficulty: "intermedio", style: "agresivo" },
  aleatoria: { name: "Aleatoria", description: "IA aleatoria", difficulty: "principiante", style: "impredecible" },
  aperturus: { name: "Aperturus", description: "IA de aperturas", difficulty: "intermedio", style: "teórico" },
  creativo: { name: "Creativo", description: "IA creativa", difficulty: "avanzado", style: "creativo" },
  defensor: { name: "Defensor", description: "IA defensiva", difficulty: "intermedio", style: "defensivo" },
  humanoide: { name: "Humanoide", description: "IA humanoide", difficulty: "variable", style: "humano" },
  llm: { name: "LLM", description: "IA de lenguaje", difficulty: "avanzado", style: "analítico" },
  posicional: { name: "Posicional", description: "IA posicional", difficulty: "avanzado", style: "posicional" },
  stocky: { name: "Stocky", description: "IA tradicional", difficulty: "experto", style: "calculador" },
  stylo: { name: "Stylo", description: "IA adaptativa", difficulty: "avanzado", style: "adaptativo" },
  tactix: { name: "Tactix", description: "IA táctica", difficulty: "intermedio", style: "táctico" },
  principiante: { name: "Principiante", description: "IA para novatos", difficulty: "principiante", style: "educativo" },
  maestro: { name: "Maestro", description: "IA de nivel maestro", difficulty: "experto", style: "maestro" },
  gambito: { name: "Gambito", description: "IA de sacrificios", difficulty: "intermedio", style: "sacrificio" },
  finales: { name: "Finales", description: "IA de finales", difficulty: "avanzado", style: "técnico" },
  blitz: { name: "Blitz", description: "IA rápida", difficulty: "intermedio", style: "rápido" },
  clasico: { name: "Clásico", description: "IA clásica", difficulty: "intermedio", style: "clásico" },
  romantico: { name: "Romántico", description: "IA romántica", difficulty: "intermedio", style: "romántico" },
  hipermoderno: { name: "Hipermoderno", description: "IA hipermoderna", difficulty: "avanzado", style: "hipermoderno" },
  sovietico: { name: "Soviético", description: "IA soviética", difficulty: "avanzado", style: "soviético" }
};

// Combinación de todos los motores disponibles
const AIEngines = {
  // Motores legacy
  ...LegacyEngines,
  
  // 55 Bots de Stockfish
  ...StockfishBots,
  
  // 6 IAs principales
  ...MainAIs
};

// Funciones de utilidad
export const getAIByDifficulty = (difficulty) => {
  return Object.values(AIEngines).filter(ai => ai.difficulty === difficulty || ai.category === difficulty);
};

export const getAIByStyle = (style) => {
  return Object.values(AIEngines).filter(ai => ai.style === style);
};

export const getRandomAI = (category = null) => {
  const engines = category ? 
    Object.values(AIEngines).filter(ai => ai.category === category) : 
    Object.values(AIEngines);
  return engines[Math.floor(Math.random() * engines.length)];
};

export const getAIRecommendation = (playerElo) => {
  // Usar el sistema de recomendación de bots si hay ELO
  if (playerElo && typeof playerElo === 'number') {
    return getRecommendedBot(playerElo);
  }
  
  // Fallback a selección aleatoria
  return getRandomAI('intermedio');
};

export { StockfishBots, MainAIs, BotCategories, getBotById };
export default AIEngines;