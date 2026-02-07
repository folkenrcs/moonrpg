/**
 * SISTEMA DE PROGRESSÃO
 * Baseado no Sanguina RPG com melhorias
 * - Level up (1-20)
 * - XP quadrático
 * - Recompensas escaláveis
 */

import type { Character, VictimRecord } from './types';
import { MAX_LEVEL, MAX_RESISTANCE } from './types';

/**
 * Calcula XP necessário para próximo nível (curva quadrática)
 */
export function getXpForNextLevel(currentLevel: number): number {
  if (currentLevel >= MAX_LEVEL) return Infinity;
  return 500 * Math.pow(currentLevel + 1, 2);
}

/**
 * Calcula XP total necessário para alcançar um nível
 */
export function getTotalXpForLevel(targetLevel: number): number {
  let totalXp = 0;
  for (let level = 1; level < targetLevel; level++) {
    totalXp += getXpForNextLevel(level);
  }
  return totalXp;
}

/**
 * Level Up - aumenta atributos do personagem
 */
export function levelUp(character: Character): Character {
  if (character.level >= MAX_LEVEL) {
    return character;
  }

  const STAT_BONUS = 10;
  const RESISTANCE_BONUS = 0.01;

  return {
    ...character,
    level: character.level + 1,
    strength: character.strength + STAT_BONUS,
    agility: character.agility + STAT_BONUS,
    speed: character.speed + STAT_BONUS,
    intelligence: character.intelligence + STAT_BONUS,
    perception: character.perception + STAT_BONUS,
    resistance: Math.min(character.resistance + RESISTANCE_BONUS, MAX_RESISTANCE),
    maxHealth: character.maxHealth + STAT_BONUS,
    health: character.maxHealth + STAT_BONUS, // Cura ao subir de nível
    maxEnergy: character.maxEnergy + Math.floor(STAT_BONUS / 2),
    energy: character.maxEnergy + Math.floor(STAT_BONUS / 2),
  };
}

/**
 * Aplica XP e faz level up automático se necessário
 */
export function gainXp(character: Character, xpAmount: number): Character {
  let updated = {
    ...character,
    xp: character.xp + xpAmount,
  };

  // Continua subindo de nível enquanto tiver XP suficiente
  while (
    updated.level < MAX_LEVEL &&
    updated.xp >= getXpForNextLevel(updated.level)
  ) {
    const xpNeeded = getXpForNextLevel(updated.level);
    updated = {
      ...levelUp(updated),
      xp: updated.xp - xpNeeded,
    };
  }

  return updated;
}

/**
 * Calcula recompensa de XP baseada no inimigo derrotado
 */
export function calculateXpReward(
  enemyPower: number,
  enemyLevel: number
): number {
  const basXp = 50;
  const powerBonus = enemyPower * 0.5;
  const levelBonus = enemyLevel * 20;
  return Math.floor(baseXp + powerBonus + levelBonus);
}

/**
 * Calcula recompensa de ouro baseada no inimigo
 */
export function calculateGoldReward(
  enemyGold: number,
  enemyPower: number
): number {
  const lootPercent = 0.3; // 30% do ouro do inimigo
  const randomBonus = Math.floor(Math.random() * 50);
  return Math.floor(enemyGold * lootPercent + randomBonus);
}

/**
 * Registra vitória e aplica recompensas
 */
export function recordVictory(
  player: Character,
  enemy: Character
): Character {
  const xpReward = calculateXpReward(enemy.power, enemy.level);
  const goldReward = calculateGoldReward(enemy.gold, enemy.power);

  const victimRecord: VictimRecord = {
    name: enemy.name,
    power: enemy.power,
    level: enemy.level,
    timestamp: Date.now(),
  };

  let updated = gainXp(player, xpReward);
  updated = {
    ...updated,
    gold: updated.gold + goldReward,
    killCount: updated.killCount + 1,
    victims: [...updated.victims, victimRecord],
  };

  return updated;
}

/**
 * Cura personagem após batalha (50% HP, 100% energia)
 */
export function healAfterBattle(character: Character): Character {
  return {
    ...character,
    health: Math.min(
      character.maxHealth,
      character.health + character.maxHealth * 0.5
    ),
    energy: character.maxEnergy,
    morale: character.maxMorale,
    activeBuffs: [],
    combatTurnCounter: 0,
    accumulatedDamage: 0,
    consecutiveMisses: 0,
  };
}

/**
 * Calcula progressão percentual para próximo nível
 */
export function getLevelProgress(character: Character): number {
  if (character.level >= MAX_LEVEL) return 100;

  const xpNeeded = getXpForNextLevel(character.level);
  return (character.xp / xpNeeded) * 100;
}

/**
 * Retorna informações de progressão formatadas
 */
export function getProgressionInfo(character: Character) {
  const xpForNext = getXpForNextLevel(character.level);
  const progress = getLevelProgress(character);
  const isMaxLevel = character.level >= MAX_LEVEL;

  return {
    currentLevel: character.level,
    currentXp: character.xp,
    xpForNextLevel: isMaxLevel ? 0 : xpForNext,
    progressPercent: progress,
    isMaxLevel,
    killCount: character.killCount,
    gold: character.gold,
    totalVictims: character.victims.length,
  };
}
