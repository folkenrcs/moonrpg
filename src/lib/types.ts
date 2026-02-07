/**
 * MOON RPG - Sistema de Tipos Unificado
 * Combina os melhores elementos dos 3 protótipos:
 * - Adventure RPG: Sistema de combate sofisticado
 * - Dream RPG: Arquitetura TypeScript limpa
 * - Sanguina RPG: Sistema de progressão completo
 */

// ==================== RAÇAS E ARQUÉTIPOS ====================

export type Race = 'vampire' | 'werewolf' | 'hunter';

export type VampireArchetype =
  | 'Classic'
  | 'Bat'
  | 'Dark'
  | 'Psychic'
  | 'Bestial'
  | 'Real'
  | 'Ancient'
  | 'Blutaristokrat'
  | 'Puppeteer'
  | 'Chimera';

export type WerewolfArchetype =
  | 'Crinos'
  | 'Flesh Eater'
  | 'Stalker'
  | 'Lupus'
  | 'Howler';

export type HunterArchetype =
  | 'Sniper'
  | 'Liebert'
  | 'Alchemist'
  | 'The Bait'
  | 'Trapper';

export type Archetype = VampireArchetype | WerewolfArchetype | HunterArchetype;

// ==================== RANKS (SISTEMA DE PODER) ====================

export type VampireRank = 'D' | 'C' | 'B' | 'A' | 'S' | 'SS';
export type WerewolfRank = 'Omega' | 'Beta' | 'Alpha';
export type HunterRank = 'Recruit' | 'Veteran' | 'Elite' | 'Master' | 'Legendary';
export type Rank = VampireRank | WerewolfRank | HunterRank;

// ==================== PERSONAGEM ====================

export interface Character {
  // Identidade
  id: string;
  name: string;
  race: Race;
  archetype: Archetype;
  rank: Rank;

  // Progressão (do Sanguina RPG)
  level: number;
  xp: number;
  killCount: number;
  gold: number;

  // Atributos Base
  strength: number;
  agility: number;
  speed: number;
  intelligence: number;
  resistance: number;
  perception: number;

  // Recursos de Combate
  health: number;
  maxHealth: number;
  energy: number;
  maxEnergy: number;
  morale: number;
  maxMorale: number;

  // Poder Calculado
  power: number;

  // Estado de Combate
  activeBuffs: Buff[];
  combatTurnCounter: number;
  accumulatedDamage: number; // Para The Bait
  consecutiveMisses: number; // Para Blutaristokrat

  // Histórico (do Sanguina RPG)
  victims: VictimRecord[];
}

export interface VictimRecord {
  name: string;
  power: number;
  level: number;
  timestamp: number;
}

// ==================== SISTEMA DE COMBATE ====================

export interface AttackEffect {
  type:
    | 'damage_over_time'
    | 'lifesteal'
    | 'energy_drain'
    | 'morale_damage'
    | 'morale_cost'
    | 'resistance_pierce'
    | 'critical'
    | 'buff_strength'
    | 'buff_agility'
    | 'buff_speed'
    | 'buff_resistance'
    | 'buff_dodge'
    | 'debuff_strength'
    | 'debuff_agility'
    | 'debuff_speed'
    | 'debuff_resistance'
    | 'immobilize'
    | 'regeneration'
    | 'self_heal'
    | 'low_accuracy'
    | 'unavoidable'
    | 'damage_accumulate'
    | 'accumulated_damage_release'
    | 'instant_death_if_zero_morale'
    | 'fear_based_damage';

  value?: number;
  duration?: number;
  chance?: number;
}

export interface Attack {
  name: string;
  multiplier: number;
  energyCost: number;
  hpCost?: number; // Para Blutaristokrat
  effects?: AttackEffect[];
  description: string;
}

export interface Buff {
  type: string;
  value: number;
  duration: number;
  source: string;
}

// ==================== DADOS DE RAÇA ====================

export interface RaceData {
  emoji: string;
  baseStats: {
    strength: number;
    agility: number;
    speed: number;
    intelligence: number;
    resistance: number;
    perception: number;
    health: number;
    energy: number;
    morale: number;
  };
  rankBonuses: Record<string, number>;
  archetypeBonuses: Record<string, Partial<Character>>;
  archetypeWeights: Record<string, number>;
}

// ==================== MOVESET ====================

export type MovesetData = Record<Archetype, Attack[]>;

// ==================== ESTADO DO JOGO ====================

export type GameScreen =
  | 'menu'
  | 'character-creation'
  | 'exploring'
  | 'combat'
  | 'victory'
  | 'defeat'
  | 'character-sheet';

export interface GameState {
  screen: GameScreen;
  player: Character | null;
  enemy: Character | null;
  combatLog: CombatLogEntry[];
  isPlayerTurn: boolean;
}

export interface CombatLogEntry {
  id: string;
  message: string;
  type: 'player' | 'enemy' | 'system' | 'damage' | 'heal' | 'buff' | 'debuff';
  timestamp: number;
}

// ==================== CRIAÇÃO DE PERSONAGEM ====================

export interface CharacterCreationData {
  race?: Race;
  archetype?: Archetype;
  rank?: Rank;
  name?: string;
}

// ==================== CONSTANTES ====================

export const MAX_LEVEL = 20;
export const MAX_RESISTANCE = 0.90; // 90%
export const MAX_MORALE = 100;

export const RANK_MULTIPLIERS: Record<string, number> = {
  // Vampiros
  'D': 1.0,
  'C': 1.4,
  'B': 1.8,
  'A': 2.2,
  'S': 2.6,
  'SS': 3.2,
  // Lobisomens
  'Omega': 1.0,
  'Beta': 1.6,
  'Alpha': 2.4,
  // Caçadores
  'Recruit': 1.0,
  'Veteran': 1.4,
  'Elite': 1.8,
  'Master': 2.2,
  'Legendary': 2.8,
};

// ==================== UTILITÁRIOS DE TIPO ====================

export const isVampire = (race: Race): race is 'vampire' => race === 'vampire';
export const isWerewolf = (race: Race): race is 'werewolf' => race === 'werewolf';
export const isHunter = (race: Race): race is 'hunter' => race === 'hunter';

export const getAvailableRanks = (race: Race): Rank[] => {
  switch (race) {
    case 'vampire':
      return ['D', 'C', 'B', 'A', 'S', 'SS'];
    case 'werewolf':
      return ['Omega', 'Beta', 'Alpha'];
    case 'hunter':
      return ['Recruit', 'Veteran', 'Elite', 'Master', 'Legendary'];
  }
};

export const getAvailableArchetypes = (race: Race): Archetype[] => {
  switch (race) {
    case 'vampire':
      return ['Classic', 'Bat', 'Dark', 'Psychic', 'Bestial', 'Real', 'Ancient', 'Blutaristokrat', 'Puppeteer', 'Chimera'];
    case 'werewolf':
      return ['Crinos', 'Flesh Eater', 'Stalker', 'Lupus', 'Howler'];
    case 'hunter':
      return ['Sniper', 'Liebert', 'Alchemist', 'The Bait', 'Trapper'];
  }
};
