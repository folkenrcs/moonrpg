/**
 * SISTEMA DE COMBATE
 * Baseado no Adventure RPG com melhorias
 */

import type { Character, Attack, CombatLogEntry } from './types';
import { getMovesForArchetype } from './movesets';
import {
  getActiveStatModifiers,
  calculateEffectModifiers,
  applyAttackEffects,
  processBuffsTick,
} from './effectProcessor';

const ENERGY_REGEN_PER_TURN = 8; // 8% da energia máxima por turno

/**
 * Verifica se um ataque pode ser executado
 */
export function canExecuteAttack(character: Character, attack: Attack): boolean {
  const mods = getActiveStatModifiers(character);

  if (mods.immobilized) return false;

  // Checa custo de energia
  if (attack.energyCost > character.energy) return false;

  // Checa custo de HP (Blutaristokrat)
  if (attack.hpCost && attack.hpCost >= character.health) return false;

  return true;
}

/**
 * Calcula chance de esquiva
 */
function calculateDodgeChance(
  attacker: Character,
  defender: Character
): number {
  const atkMods = getActiveStatModifiers(attacker);
  const defMods = getActiveStatModifiers(defender);

  const effAgiAtk = Math.max(10, attacker.agility + atkMods.agility);
  const effAgiDef = Math.max(10, defender.agility + defMods.agility);

  let dodgeChance =
    effAgiDef / (effAgiDef + effAgiAtk + 150) +
    (defender.intelligence * 0.001 - attacker.intelligence * 0.001) +
    defMods.dodgeChance;

  return Math.max(0, Math.min(0.95, dodgeChance));
}

/**
 * Calcula dano do ataque (sistema sofisticado do Adventure RPG)
 */
function calculateDamage(
  attacker: Character,
  defender: Character,
  attack: Attack
): number {
  const atkMods = getActiveStatModifiers(attacker);
  const defMods = getActiveStatModifiers(defender);

  const effStr = Math.max(10, attacker.strength + atkMods.strength);
  const effAgiAtk = Math.max(10, attacker.agility + atkMods.agility);
  const effAgiDef = Math.max(10, defender.agility + defMods.agility);
  const effIntAtk = Math.max(10, attacker.intelligence + atkMods.intelligence);
  const effIntDef = Math.max(10, defender.intelligence + defMods.intelligence);

  const { damageMult, resMod } = calculateEffectModifiers(
    attacker,
    defender,
    attack
  );

  const effRes = Math.max(
    0,
    Math.min(0.95, defender.resistance + defMods.resistance + resMod)
  );

  // Cálculo multi-fatorial de dano
  let baseDamage = (1 + attack.multiplier) * effStr * (1 + effAgiAtk / 1000);
  baseDamage *= damageMult;

  // Anti-stalemate: dano aumenta após turno 20
  if (attacker.combatTurnCounter >= 20) {
    const stalemateMult =
      1.0 + ((attacker.combatTurnCounter - 20) / 10) * 0.1;
    baseDamage *= stalemateMult;
  }

  let afterRes = baseDamage * (1 - effRes);
  const intBonus = afterRes * (effIntAtk * 0.0035);
  let afterInt = afterRes + intBonus;
  const agiReduction = afterInt * (effAgiDef * 0.002);
  let afterAgi = afterInt - agiReduction;
  const intReduction = afterAgi * (effIntDef * 0.002);

  return Math.max(afterAgi - intReduction, 0);
}

/**
 * Executa um ataque completo
 */
export function executeAttack(
  attacker: Character,
  defender: Character,
  attack: Attack,
  logs: CombatLogEntry[]
): {
  attacker: Character;
  defender: Character;
  damage: number;
  dodged: boolean;
} {
  let a = { ...attacker };
  let d = { ...defender };

  // Incrementa contador de turnos
  a.combatTurnCounter++;

  // Processa buffs/debuffs de tick
  a = processBuffsTick(a, logs);
  d = processBuffsTick(d, logs);

  // Verifica imobilização
  const atkMods = getActiveStatModifiers(a);
  if (atkMods.immobilized) {
    logs.push({
      id: crypto.randomUUID(),
      message: `⛓️ ${a.name} está IMOBILIZADO e não pode atacar!`,
      type: 'system',
      timestamp: Date.now(),
    });
    return { attacker: a, defender: d, damage: 0, dodged: false };
  }

  // Paga custo de energia
  if (attack.energyCost > 0) {
    a.energy = Math.max(0, a.energy - attack.energyCost);
  }

  // Paga custo de HP (Blutaristokrat)
  if (attack.hpCost) {
    a.health = Math.max(1, a.health - attack.hpCost);
    logs.push({
      id: crypto.randomUUID(),
      message: `🩸 ${a.name} sacrifica ${attack.hpCost} HP para usar ${attack.name}!`,
      type: 'damage',
      timestamp: Date.now(),
    });
  }

  // Verifica esquiva
  const dodgeChance = calculateDodgeChance(a, d);
  const { hitChanceModifier } = calculateEffectModifiers(a, d, attack);

  const actualDodgeChance = Math.max(
    0,
    Math.min(0.99, dodgeChance + hitChanceModifier)
  );

  if (Math.random() < actualDodgeChance && hitChanceModifier < 100) {
    a.consecutiveMisses++;
    logs.push({
      id: crypto.randomUUID(),
      message: `💨 ${d.name} ESQUIVOU de ${attack.name}!`,
      type: 'system',
      timestamp: Date.now(),
    });

    // Blutaristokrat: acerto garantido após 3 misses
    if (a.archetype === 'Blutaristokrat' && a.consecutiveMisses >= 3) {
      logs.push({
        id: crypto.randomUUID(),
        message: `⚡ ${a.name} não pode mais errar - próximo ataque é garantido!`,
        type: 'system',
        timestamp: Date.now(),
      });
    }

    return { attacker: a, defender: d, damage: 0, dodged: true };
  }

  a.consecutiveMisses = 0;

  // Calcula dano
  let damage = calculateDamage(a, d, attack);

  // The Bait acumula dano recebido
  if (d.archetype === 'The Bait') {
    d.accumulatedDamage += damage;
  }

  // Aplica dano
  d.health = Math.max(0, d.health - damage);

  logs.push({
    id: crypto.randomUUID(),
    message: `⚔️ ${a.name} usou ${attack.name} causando ${damage.toFixed(0)} de dano!`,
    type: 'player',
    timestamp: Date.now(),
  });

  // Aplica efeitos do ataque
  const result = applyAttackEffects(a, d, attack, damage, logs);
  a = result.attacker;
  d = result.defender;

  return { attacker: a, defender: d, damage, dodged: false };
}

/**
 * Regenera energia do personagem
 */
export function regenerateEnergy(character: Character): Character {
  const regen = Math.floor(character.maxEnergy * (ENERGY_REGEN_PER_TURN / 100));
  return {
    ...character,
    energy: Math.min(character.maxEnergy, character.energy + regen),
  };
}

/**
 * Obtém ataques disponíveis para o personagem
 */
export function getAvailableAttacks(character: Character): Attack[] {
  const moves = getMovesForArchetype(character.archetype);
  return moves.filter((move) => canExecuteAttack(character, move));
}

/**
 * Seleciona ataque da IA (inimigo)
 */
export function selectEnemyAttack(enemy: Character): Attack | null {
  const available = getAvailableAttacks(enemy);

  if (available.length === 0) return null;

  // IA inteligente: inimigos com INT > 150 escolhem melhor ataque
  if (enemy.intelligence > 150) {
    const sorted = [...available].sort(
      (a, b) => b.multiplier - a.multiplier
    );
    return sorted[0];
  }

  // IA simples: escolha aleatória
  return available[Math.floor(Math.random() * available.length)];
}

/**
 * Verifica se o combate terminou
 */
export function isCombatOver(
  player: Character,
  enemy: Character
): 'player_won' | 'enemy_won' | 'ongoing' {
  if (player.health <= 0) return 'enemy_won';
  if (enemy.health <= 0) return 'player_won';

  // Puppeteer: pode matar de medo
  if (enemy.morale <= 0 && player.archetype === 'Puppeteer') {
    return 'player_won';
  }
  if (player.morale <= 0 && enemy.archetype === 'Puppeteer') {
    return 'enemy_won';
  }

  return 'ongoing';
}
