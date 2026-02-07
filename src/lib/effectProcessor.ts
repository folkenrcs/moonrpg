/**
 * PROCESSADOR DE EFEITOS
 * Baseado no Dream RPG com extensões do Adventure RPG
 * Gerencia buffs, debuffs e efeitos de ataque
 */

import type { Character, Buff, Attack, AttackEffect, CombatLogEntry } from './types';

export interface StatModifiers {
  strength: number;
  agility: number;
  speed: number;
  intelligence: number;
  resistance: number;
  dodgeChance: number;
  immobilized: boolean;
}

/**
 * Calcula modificadores ativos dos buffs/debuffs
 */
export function getActiveStatModifiers(character: Character): StatModifiers {
  const mods: StatModifiers = {
    strength: 0,
    agility: 0,
    speed: 0,
    intelligence: 0,
    resistance: 0,
    dodgeChance: 0,
    immobilized: false,
  };

  for (const buff of character.activeBuffs) {
    switch (buff.type) {
      case 'buff_strength':
        mods.strength += buff.value;
        break;
      case 'debuff_strength':
        mods.strength -= buff.value;
        break;
      case 'buff_agility':
        mods.agility += buff.value;
        break;
      case 'debuff_agility':
        mods.agility -= buff.value;
        break;
      case 'buff_speed':
        mods.speed += buff.value;
        break;
      case 'debuff_speed':
        mods.speed -= buff.value;
        break;
      case 'buff_resistance':
        mods.resistance += buff.value;
        break;
      case 'debuff_resistance':
        mods.resistance -= buff.value;
        break;
      case 'buff_dodge':
        mods.dodgeChance += buff.value;
        break;
      case 'immobilize':
        mods.immobilized = true;
        break;
    }
  }

  return mods;
}

/**
 * Processa efeitos de buff/debuff por turno (DoT, regeneração, etc.)
 */
export function processBuffsTick(
  character: Character,
  logs: CombatLogEntry[]
): Character {
  const updated = { ...character, activeBuffs: [...character.activeBuffs] };
  const toRemove: number[] = [];

  for (let i = 0; i < updated.activeBuffs.length; i++) {
    const buff = { ...updated.activeBuffs[i] };
    updated.activeBuffs[i] = buff;

    // Dano contínuo (DoT)
    if (buff.type === 'damage_over_time') {
      const dmg = updated.maxHealth * buff.value;
      updated.health = Math.max(0, updated.health - dmg);
      logs.push({
        id: crypto.randomUUID(),
        message: `🔥 ${updated.name} sofreu ${dmg.toFixed(0)} de dano contínuo!`,
        type: 'damage',
        timestamp: Date.now(),
      });
    }

    // Regeneração passiva
    if (buff.type === 'regeneration') {
      const heal = updated.maxHealth * buff.value;
      updated.health = Math.min(updated.maxHealth, updated.health + heal);
      logs.push({
        id: crypto.randomUUID(),
        message: `💚 ${updated.name} regenerou ${heal.toFixed(0)} HP!`,
        type: 'heal',
        timestamp: Date.now(),
      });
    }

    // Reduz duração
    buff.duration -= 1;
    if (buff.duration <= 0) {
      toRemove.push(i);
    }
  }

  // Remove buffs expirados
  updated.activeBuffs = updated.activeBuffs.filter(
    (_, i) => !toRemove.includes(i)
  );

  return updated;
}

/**
 * Calcula modificadores de efeitos de ataque (crítico, pierce, etc.)
 */
export function calculateEffectModifiers(
  attacker: Character,
  defender: Character,
  attack: Attack
): {
  damageMultiplier: number;
  resistanceModifier: number;
  hitChanceModifier: number;
} {
  let damageMultiplier = 1.0;
  let resistanceModifier = 0.0;
  let hitChanceModifier = 0.0;

  if (!attack.effects) return { damageMultiplier, resistanceModifier, hitChanceModifier };

  for (const effect of attack.effects) {
    switch (effect.type) {
      case 'resistance_pierce':
        resistanceModifier -= effect.value ?? 0;
        break;

      case 'critical':
        if (Math.random() < (effect.chance ?? 0)) {
          damageMultiplier *= 1.5;
        }
        break;

      case 'low_accuracy':
        if (Math.random() < (effect.chance ?? 0)) {
          hitChanceModifier = -999; // Miss forçado
        }
        break;

      case 'unavoidable':
        if (Math.random() < (effect.chance ?? 0)) {
          hitChanceModifier = 999; // Hit garantido
        }
        break;

      case 'fear_based_damage': {
        const fearFactor = Math.max(0, (defender.maxMorale - defender.morale) / defender.maxMorale);
        damageMultiplier += fearFactor * 2.0;
        break;
      }
    }
  }

  return { damageMultiplier, resistanceModifier, hitChanceModifier };
}

/**
 * Adiciona um buff/debuff ao personagem
 */
function addBuff(character: Character, buff: Buff): Character {
  return {
    ...character,
    activeBuffs: [...character.activeBuffs, buff],
  };
}

/**
 * Aplica efeitos do ataque após o dano ser calculado
 */
export function applyAttackEffects(
  attacker: Character,
  defender: Character,
  attack: Attack,
  damageDealt: number,
  logs: CombatLogEntry[]
): { attacker: Character; defender: Character } {
  let a = { ...attacker };
  let d = { ...defender };

  if (!attack.effects) return { attacker: a, defender: d };

  for (const effect of attack.effects) {
    switch (effect.type) {
      // Efeitos de cura/drenagem
      case 'lifesteal': {
        const heal = damageDealt * (effect.value ?? 0);
        a.health = Math.min(a.maxHealth, a.health + heal);
        logs.push({
          id: crypto.randomUUID(),
          message: `💉 ${a.name} recuperou ${heal.toFixed(0)} HP via lifesteal!`,
          type: 'heal',
          timestamp: Date.now(),
        });
        break;
      }

      case 'self_heal': {
        const heal = a.maxHealth * (effect.value ?? 0);
        a.health = Math.min(a.maxHealth, a.health + heal);
        logs.push({
          id: crypto.randomUUID(),
          message: `💚 ${a.name} se curou em ${heal.toFixed(0)} HP!`,
          type: 'heal',
          timestamp: Date.now(),
        });
        break;
      }

      // Dano contínuo
      case 'damage_over_time':
        d = addBuff(d, {
          type: 'damage_over_time',
          value: effect.value ?? 0,
          duration: effect.duration ?? 1,
          source: attack.name,
        });
        logs.push({
          id: crypto.randomUUID(),
          message: `🔥 ${d.name} está queimando por ${effect.duration} turnos!`,
          type: 'debuff',
          timestamp: Date.now(),
        });
        break;

      // Regeneração
      case 'regeneration':
        if (!a.activeBuffs.some((b) => b.type === 'regeneration')) {
          a = addBuff(a, {
            type: 'regeneration',
            value: effect.value ?? 0,
            duration: 999,
            source: attack.name,
          });
          logs.push({
            id: crypto.randomUUID(),
            message: `🌟 ${a.name} ativou regeneração passiva!`,
            type: 'buff',
            timestamp: Date.now(),
          });
        }
        break;

      // Dano de moral
      case 'morale_damage':
        d.morale = Math.max(0, d.morale - (effect.value ?? 0));
        logs.push({
          id: crypto.randomUUID(),
          message: `😨 ${d.name} perdeu ${effect.value} de moral! (${d.morale.toFixed(0)}/${d.maxMorale})`,
          type: 'debuff',
          timestamp: Date.now(),
        });
        break;

      case 'morale_cost':
        a.morale = Math.max(0, a.morale - (effect.value ?? 0));
        logs.push({
          id: crypto.randomUUID(),
          message: `😡 ${a.name} perdeu ${effect.value} de moral!`,
          type: 'debuff',
          timestamp: Date.now(),
        });
        // Flesh Eater pode morrer de perda de sanidade
        if (a.morale <= 0 && a.archetype === 'Flesh Eater') {
          a.health = 0;
          logs.push({
            id: crypto.randomUUID(),
            message: `💀 ${a.name} morreu de exaustão mental!`,
            type: 'system',
            timestamp: Date.now(),
          });
        }
        break;

      // Drenagem de energia
      case 'energy_drain': {
        const stolen = Math.min(effect.value ?? 0, d.energy);
        d.energy = Math.max(0, d.energy - (effect.value ?? 0));
        a.energy = Math.min(a.maxEnergy, a.energy + stolen);
        logs.push({
          id: crypto.randomUUID(),
          message: `⚡ ${a.name} drenou ${stolen.toFixed(0)} de energia de ${d.name}!`,
          type: 'debuff',
          timestamp: Date.now(),
        });
        break;
      }

      // Buffs de atributos
      case 'buff_strength':
        a = addBuff(a, {
          type: 'buff_strength',
          value: effect.value ?? 0,
          duration: effect.duration ?? 1,
          source: attack.name,
        });
        logs.push({
          id: crypto.randomUUID(),
          message: `💪 ${a.name} ganhou ${effect.value} de força!`,
          type: 'buff',
          timestamp: Date.now(),
        });
        break;

      case 'buff_agility':
        a = addBuff(a, {
          type: 'buff_agility',
          value: effect.value ?? 0,
          duration: effect.duration ?? 1,
          source: attack.name,
        });
        logs.push({
          id: crypto.randomUUID(),
          message: `🌀 ${a.name} ganhou ${effect.value} de agilidade!`,
          type: 'buff',
          timestamp: Date.now(),
        });
        break;

      case 'buff_speed':
        a = addBuff(a, {
          type: 'buff_speed',
          value: effect.value ?? 0,
          duration: effect.duration ?? 1,
          source: attack.name,
        });
        logs.push({
          id: crypto.randomUUID(),
          message: `⚡ ${a.name} ganhou ${effect.value} de velocidade!`,
          type: 'buff',
          timestamp: Date.now(),
        });
        break;

      case 'buff_resistance':
        a = addBuff(a, {
          type: 'buff_resistance',
          value: effect.value ?? 0,
          duration: effect.duration ?? 1,
          source: attack.name,
        });
        logs.push({
          id: crypto.randomUUID(),
          message: `🛡️ ${a.name} ganhou resistência!`,
          type: 'buff',
          timestamp: Date.now(),
        });
        break;

      case 'buff_dodge':
        a = addBuff(a, {
          type: 'buff_dodge',
          value: effect.value ?? 0,
          duration: effect.duration ?? 1,
          source: attack.name,
        });
        logs.push({
          id: crypto.randomUUID(),
          message: `🌀 ${a.name} ganhou esquiva!`,
          type: 'buff',
          timestamp: Date.now(),
        });
        break;

      // Debuffs de atributos
      case 'debuff_strength':
        d = addBuff(d, {
          type: 'debuff_strength',
          value: effect.value ?? 0,
          duration: effect.duration ?? 1,
          source: attack.name,
        });
        logs.push({
          id: crypto.randomUUID(),
          message: `💔 ${d.name} perdeu ${effect.value} de força!`,
          type: 'debuff',
          timestamp: Date.now(),
        });
        break;

      case 'debuff_agility':
        d = addBuff(d, {
          type: 'debuff_agility',
          value: effect.value ?? 0,
          duration: effect.duration ?? 1,
          source: attack.name,
        });
        logs.push({
          id: crypto.randomUUID(),
          message: `🐌 ${d.name} perdeu ${effect.value} de agilidade!`,
          type: 'debuff',
          timestamp: Date.now(),
        });
        break;

      case 'debuff_speed':
        d = addBuff(d, {
          type: 'debuff_speed',
          value: effect.value ?? 0,
          duration: effect.duration ?? 1,
          source: attack.name,
        });
        logs.push({
          id: crypto.randomUUID(),
          message: `🐢 ${d.name} perdeu ${effect.value} de velocidade!`,
          type: 'debuff',
          timestamp: Date.now(),
        });
        break;

      case 'debuff_resistance':
        d = addBuff(d, {
          type: 'debuff_resistance',
          value: effect.value ?? 0,
          duration: effect.duration ?? 1,
          source: attack.name,
        });
        logs.push({
          id: crypto.randomUUID(),
          message: `🛡️ ${d.name} perdeu resistência!`,
          type: 'debuff',
          timestamp: Date.now(),
        });
        break;

      // Imobilização
      case 'immobilize':
        d = addBuff(d, {
          type: 'immobilize',
          value: 0,
          duration: effect.duration ?? 1,
          source: attack.name,
        });
        logs.push({
          id: crypto.randomUUID(),
          message: `🔒 ${d.name} foi IMOBILIZADO por ${effect.duration} turnos!`,
          type: 'debuff',
          timestamp: Date.now(),
        });
        break;

      // The Bait - Acúmulo de dano
      case 'damage_accumulate':
        logs.push({
          id: crypto.randomUUID(),
          message: `🎯 ${a.name} está acumulando dano...`,
          type: 'system',
          timestamp: Date.now(),
        });
        break;

      case 'accumulated_damage_release':
        if (a.accumulatedDamage > 0) {
          const bonus = a.accumulatedDamage * 2.0;
          d.health = Math.max(0, d.health - bonus);
          logs.push({
            id: crypto.randomUUID(),
            message: `💥 ${a.name} liberou ${bonus.toFixed(0)} de dano acumulado!`,
            type: 'damage',
            timestamp: Date.now(),
          });
          a.accumulatedDamage = 0;
        }
        break;

      // Puppeteer - Morte instantânea por moral
      case 'instant_death_if_zero_morale':
        if (d.morale <= 0) {
          d.health = 0;
          logs.push({
            id: crypto.randomUUID(),
            message: `💀 ${d.name} MORREU DE MEDO!`,
            type: 'system',
            timestamp: Date.now(),
          });
        }
        break;
    }
  }

  return { attacker: a, defender: d };
}
