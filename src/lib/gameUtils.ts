/**
 * GAME UTILS - Criação de personagens e utilitários
 * Combina dados das raças dos 3 protótipos
 */

import type {
  Character,
  Race,
  Rank,
  Archetype,
  RaceData,
  VampireArchetype,
  WerewolfArchetype,
  HunterArchetype,
  VampireRank,
  WerewolfRank,
  HunterRank,
} from './types';
import { RANK_MULTIPLIERS, MAX_MORALE } from './types';

// ==================== GERAÇÃO DE NOMES ====================

const INICIO_ANGLO = ['Al', 'Ar', 'Be', 'Cal', 'Dar', 'El', 'Fin', 'Gar', 'Hal', 'Jer', 'Kel', 'Lor', 'Mar', 'Nor', 'Ral', 'Vel', 'Wil', 'Tor', 'Sel', 'Fen'];
const MEIO_ANGLO = ['an', 'en', 'il', 'or', 'ar', 'el', 'in', 'on', 'ir', 'ur', 'al', 'er', 'as', 'is', 'os'];
const FIM_ANGLO = ['on', 'ar', 'us', 'io', 'en', 'el', 'an', 'or', 'is', 'er', 'os', 'um', 'al'];
const INICIO_LATINO = ['Al', 'Am', 'Ca', 'Da', 'El', 'Fa', 'Ga', 'Lu', 'Ma', 'Mi', 'Na', 'Pa', 'Ra', 'Sa', 'Ti', 'Vi', 'Zu', 'Lio', 'Gio', 'Ria'];
const MEIO_LATINO = ['an', 'en', 'il', 'or', 'ar', 'el', 'in', 'on', 'ir', 'ur', 'al', 'es', 'as', 'is', 'os'];
const FIM_LATINO = ['us', 'a', 'io', 'on', 'is', 'ar', 'or', 'um', 'es', 'os', 'el'];

export function generateName(): string {
  const estilo = Math.random();
  let inicios: string[], meios: string[], fins: string[];

  if (estilo < 0.33) {
    inicios = INICIO_ANGLO;
    meios = MEIO_ANGLO;
    fins = FIM_ANGLO;
  } else if (estilo < 0.66) {
    inicios = INICIO_LATINO;
    meios = MEIO_LATINO;
    fins = FIM_LATINO;
  } else {
    inicios = [...INICIO_ANGLO, ...INICIO_LATINO];
    meios = [...MEIO_ANGLO, ...MEIO_LATINO];
    fins = [...FIM_ANGLO, ...FIM_LATINO];
  }

  const partes = Math.random() < 0.7 ? 2 : 3;
  let nome = inicios[Math.floor(Math.random() * inicios.length)];
  if (partes >= 2) nome += meios[Math.floor(Math.random() * meios.length)];
  if (partes === 3 || (partes === 2 && Math.random() < 0.5))
    nome += fins[Math.floor(Math.random() * fins.length)];

  return nome.charAt(0).toUpperCase() + nome.slice(1).toLowerCase();
}

// ==================== UTILITÁRIOS MATEMÁTICOS ====================

export function gaussianRandom(mean: number, stdDev: number): number {
  const u1 = Math.random();
  const u2 = Math.random();
  const z = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
  return z * stdDev + mean;
}

export function weightedRandom<T>(items: T[], weights: number[]): T {
  const totalWeight = weights.reduce((sum, w) => sum + w, 0);
  let random = Math.random() * totalWeight;
  for (let i = 0; i < items.length; i++) {
    random -= weights[i];
    if (random <= 0) return items[i];
  }
  return items[items.length - 1];
}

// ==================== DADOS DAS RAÇAS ====================

export const RACE_DATA: Record<Race, RaceData> = {
  vampire: {
    emoji: '🧛',
    baseStats: {
      strength: 100,
      agility: 100,
      speed: 100,
      intelligence: 100,
      resistance: 0.1,
      perception: 50,
      health: 300,
      energy: 100,
      morale: 50,
    },
    rankBonuses: {
      D: 1.0,
      C: 1.4,
      B: 1.8,
      A: 2.2,
      S: 2.6,
      SS: 3.2,
    },
    archetypeBonuses: {
      Classic: {},
      Bat: { agility: 15, perception: 10 },
      Dark: { intelligence: 20, resistance: 0.05 },
      Psychic: { intelligence: 30, perception: 15 },
      Bestial: { strength: 20, health: 50 },
      Real: { agility: 10, intelligence: 10 },
      Ancient: { strength: 30, health: 100, resistance: 0.1 },
      Blutaristokrat: { strength: 40, health: -50 },
      Puppeteer: { intelligence: 35, morale: 20 },
      Chimera: { agility: 10, intelligence: 10 },
    },
    archetypeWeights: {
      Classic: 0.68,
      Bat: 0.15,
      Dark: 0.06,
      Psychic: 0.04,
      Bestial: 0.035,
      Real: 0.03,
      Ancient: 0.005,
      Blutaristokrat: 0.01,
      Puppeteer: 0.012,
      Chimera: 0.013,
    },
  },

  werewolf: {
    emoji: '🐺',
    baseStats: {
      strength: 120,
      agility: 110,
      speed: 110,
      intelligence: 80,
      resistance: 0.1,
      perception: 60,
      health: 350,
      energy: 120,
      morale: 50,
    },
    rankBonuses: {
      Omega: 1.0,
      Beta: 1.6,
      Alpha: 2.4,
    },
    archetypeBonuses: {
      Crinos: { strength: 30, health: 100 },
      'Flesh Eater': { strength: 20, morale: -20 },
      Stalker: { agility: 25, perception: 20 },
      Lupus: { speed: 20, agility: 15 },
      Howler: { intelligence: 15, morale: 15 },
    },
    archetypeWeights: {
      Crinos: 0.3,
      'Flesh Eater': 0.15,
      Stalker: 0.25,
      Lupus: 0.2,
      Howler: 0.1,
    },
  },

  hunter: {
    emoji: '⚔️',
    baseStats: {
      strength: 60,
      agility: 80,
      speed: 70,
      intelligence: 90,
      resistance: 0.15,
      perception: 70,
      health: 250,
      energy: 100,
      morale: 65,
    },
    rankBonuses: {
      Recruit: 1.0,
      Veteran: 1.4,
      Elite: 1.8,
      Master: 2.2,
      Legendary: 2.8,
    },
    archetypeBonuses: {
      Sniper: { perception: 30, intelligence: 15 },
      Liebert: { intelligence: 35, morale: 25 },
      Alchemist: { intelligence: 25, resistance: 0.05 },
      'The Bait': { health: 100, resistance: 0.15 },
      Trapper: { intelligence: 20, perception: 15 },
    },
    archetypeWeights: {
      Sniper: 0.25,
      Liebert: 0.1,
      Alchemist: 0.25,
      'The Bait': 0.15,
      Trapper: 0.25,
    },
  },
};

// ==================== CRIAÇÃO DE PERSONAGENS ====================

export function calculatePower(character: Partial<Character>): number {
  const {
    strength = 0,
    agility = 0,
    speed = 0,
    intelligence = 0,
    resistance = 0,
    perception = 0,
    health = 0,
  } = character;

  return Math.round(
    strength +
      agility +
      speed +
      intelligence +
      resistance * 200 +
      health / 5 +
      perception
  );
}

export function createCharacter(
  name: string,
  race: Race,
  rank: Rank,
  archetype: Archetype
): Character {
  const raceData = RACE_DATA[race];
  const base = raceData.baseStats;
  const rankMult = RANK_MULTIPLIERS[rank];

  // Gera stats base com distribuição gaussiana
  let strength = Math.max(gaussianRandom(base.strength, 15), 50);
  let agility = Math.max(gaussianRandom(base.agility, 15), 50);
  let speed = Math.max(gaussianRandom(base.speed, 15), 50);
  let intelligence = Math.max(gaussianRandom(base.intelligence, 15), 50);
  let perception = Math.max(gaussianRandom(base.perception, 10), 30);
  let resistance = Math.max(
    0.01,
    Math.min(gaussianRandom(base.resistance, 0.05), 0.9)
  );
  let maxHealth = Math.max(gaussianRandom(base.health, 30), 100);
  let maxEnergy = Math.max(gaussianRandom(base.energy, 15), 60);
  let morale = Math.max(0, Math.min(gaussianRandom(base.morale, 15), 100));

  // Aplica multiplicador de rank
  const spdMult = race === 'werewolf' ? 0.85 : race === 'hunter' ? 0.9 : 0.8;
  const intMult = race === 'werewolf' ? 0.6 : race === 'hunter' ? 1 : 0.5;

  strength = Math.round(strength * rankMult);
  agility = Math.round(agility * rankMult);
  speed = Math.round(speed * rankMult * spdMult);
  intelligence = Math.round(intelligence * rankMult * intMult);
  perception = Math.round(perception * rankMult);
  resistance = Math.min(resistance * rankMult, 0.85);
  maxHealth = Math.round(maxHealth * rankMult);
  maxEnergy = Math.round(maxEnergy * rankMult);

  // Aplica bônus de arquétipo
  const arcBonus = (raceData.archetypeBonuses as any)[archetype] || {};
  if (arcBonus.strength) strength += arcBonus.strength;
  if (arcBonus.agility) agility += arcBonus.agility;
  if (arcBonus.speed) speed += arcBonus.speed;
  if (arcBonus.intelligence) intelligence += arcBonus.intelligence;
  if (arcBonus.perception) perception += arcBonus.perception;
  if (arcBonus.resistance) resistance += arcBonus.resistance;
  if (arcBonus.health) maxHealth += arcBonus.health;
  if (arcBonus.energy) maxEnergy += arcBonus.energy;
  if (arcBonus.morale) morale = Math.min(100, morale + arcBonus.morale);

  // Garantir valores mínimos
  strength = Math.max(Math.round(strength), 10);
  agility = Math.max(Math.round(agility), 20);
  speed = Math.max(Math.round(speed), 20);
  intelligence = Math.max(Math.round(intelligence), 30);
  perception = Math.max(Math.round(perception), 10);
  resistance = Math.round(Math.min(resistance, 0.85) * 100) / 100;
  maxHealth = Math.max(Math.round(maxHealth), 50);
  maxEnergy = Math.max(Math.round(maxEnergy), 30);
  morale = Math.round(Math.min(Math.max(morale, 0), 100));

  const gold = Math.max(
    Math.round(gaussianRandom(race === 'werewolf' ? 500 : 1000, 200)),
    50
  );

  const character: Character = {
    id: crypto.randomUUID(),
    name,
    race,
    archetype,
    rank,
    level: 1,
    xp: 0,
    killCount: 0,
    gold,
    strength,
    agility,
    speed,
    intelligence,
    resistance,
    perception,
    health: maxHealth,
    maxHealth,
    energy: maxEnergy,
    maxEnergy,
    morale,
    maxMorale: MAX_MORALE,
    power: 0, // será calculado abaixo
    activeBuffs: [],
    combatTurnCounter: 0,
    accumulatedDamage: 0,
    consecutiveMisses: 0,
    victims: [],
  };

  character.power = calculatePower(character);

  return character;
}

/**
 * Cria inimigo aleatório (para encontros)
 */
export function createRandomEnemy(playerPower?: number): Character {
  const raceRoll = Math.random();
  let race: Race;
  let rank: Rank;
  let archetype: Archetype;

  // Seleciona raça (50% vampiros, 30% lobisomens, 20% caçadores)
  if (raceRoll < 0.5) {
    race = 'vampire';
    const ranks: VampireRank[] = ['D', 'C', 'B', 'A', 'S', 'SS'];
    rank = weightedRandom(ranks, [0.45, 0.35, 0.1, 0.05, 0.035, 0.015]);
    const archetypes: VampireArchetype[] = [
      'Classic',
      'Bat',
      'Dark',
      'Psychic',
      'Bestial',
      'Real',
      'Ancient',
      'Blutaristokrat',
      'Puppeteer',
      'Chimera',
    ];
    archetype = weightedRandom(
      archetypes,
      [0.68, 0.15, 0.06, 0.04, 0.035, 0.03, 0.005, 0.01, 0.012, 0.013]
    );
  } else if (raceRoll < 0.8) {
    race = 'werewolf';
    const ranks: WerewolfRank[] = ['Omega', 'Beta', 'Alpha'];
    rank = weightedRandom(ranks, [0.5, 0.35, 0.15]);
    const archetypes: WerewolfArchetype[] = [
      'Crinos',
      'Flesh Eater',
      'Stalker',
      'Lupus',
      'Howler',
    ];
    archetype = weightedRandom(archetypes, [0.3, 0.15, 0.25, 0.2, 0.1]);
  } else {
    race = 'hunter';
    const ranks: HunterRank[] = [
      'Recruit',
      'Veteran',
      'Elite',
      'Master',
      'Legendary',
    ];
    rank = weightedRandom(ranks, [0.4, 0.3, 0.15, 0.1, 0.05]);
    const archetypes: HunterArchetype[] = [
      'Sniper',
      'Liebert',
      'Alchemist',
      'The Bait',
      'Trapper',
    ];
    archetype = weightedRandom(archetypes, [0.25, 0.1, 0.25, 0.15, 0.25]);
  }

  return createCharacter(generateName(), race, rank, archetype);
}
