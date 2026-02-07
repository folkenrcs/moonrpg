/**
 * MOVESETS - Ataques por Arquétipo
 * Combinado dos 3 protótipos com os melhores balanceamentos
 */

import type { Attack, Archetype } from './types';

export const MOVES: Record<Archetype, Attack[]> = {
  // ==================== VAMPIROS ====================

  Classic: [
    {
      name: 'Bite',
      multiplier: 0.25,
      energyCost: 20,
      effects: [{ type: 'lifesteal', value: 0.3 }],
      description: 'Mordida básica que drena vida'
    },
    {
      name: 'Claw Swipe',
      multiplier: 0.3,
      energyCost: 25,
      effects: [],
      description: 'Ataque com garras rápido'
    },
    {
      name: 'Mesmerize',
      multiplier: 0.15,
      energyCost: 15,
      effects: [{ type: 'morale_damage', value: 10 }],
      description: 'Hipnotiza o inimigo, quebrando sua moral'
    },
    {
      name: 'Shadow Strike',
      multiplier: 0.28,
      energyCost: 22,
      effects: [],
      description: 'Ataque das sombras'
    },
  ],

  Bat: [
    {
      name: 'Sonic Screech',
      multiplier: 0.15,
      energyCost: 20,
      effects: [{ type: 'debuff_agility', value: 10, duration: 2 }],
      description: 'Grito sônico que desorient inimigos'
    },
    {
      name: 'Wing Buffet',
      multiplier: 0.2,
      energyCost: 15,
      effects: [],
      description: 'Golpe com as asas'
    },
    {
      name: 'Aerial Dive',
      multiplier: 0.35,
      energyCost: 30,
      effects: [{ type: 'buff_dodge', value: 0.15, duration: 1 }],
      description: 'Mergulho aéreo que aumenta esquiva'
    },
    {
      name: 'Vampiric Drain',
      multiplier: 0.25,
      energyCost: 28,
      effects: [
        { type: 'lifesteal', value: 0.5 },
        { type: 'energy_drain', value: 15 }
      ],
      description: 'Drena vida e energia do inimigo'
    },
  ],

  Real: [
    {
      name: 'Precise Bite',
      multiplier: 0.3,
      energyCost: 20,
      effects: [],
      description: 'Mordida precisa e aristocrática'
    },
    {
      name: 'Agile Strike',
      multiplier: 0.25,
      energyCost: 15,
      effects: [],
      description: 'Golpe ágil e refinado'
    },
    {
      name: 'Blood Drain',
      multiplier: 0.2,
      energyCost: 25,
      effects: [{ type: 'lifesteal', value: 0.6 }],
      description: 'Drena sangue nobre'
    },
    {
      name: 'Noble Slash',
      multiplier: 0.33,
      energyCost: 27,
      effects: [{ type: 'morale_damage', value: 8 }],
      description: 'Corte nobre que intimida'
    },
  ],

  Bestial: [
    {
      name: 'Feral Claw',
      multiplier: 0.35,
      energyCost: 25,
      effects: [],
      description: 'Garras selvagens brutais'
    },
    {
      name: 'Savage Bite',
      multiplier: 0.3,
      energyCost: 20,
      effects: [{ type: 'lifesteal', value: 0.4 }],
      description: 'Mordida selvagem que recupera vida'
    },
    {
      name: 'Rage Leap',
      multiplier: 0.4,
      energyCost: 30,
      effects: [{ type: 'buff_strength', value: 15, duration: 2 }],
      description: 'Salto furioso que aumenta força'
    },
    {
      name: 'Primal Roar',
      multiplier: 0.2,
      energyCost: 18,
      effects: [{ type: 'morale_damage', value: 15 }],
      description: 'Rugido primitivo que aterroriza'
    },
  ],

  Psychic: [
    {
      name: 'Mind Blast',
      multiplier: 0.3,
      energyCost: 25,
      effects: [{ type: 'resistance_pierce', value: 0.3 }],
      description: 'Explosão mental que ignora defesas'
    },
    {
      name: 'Fear Induce',
      multiplier: 0.15,
      energyCost: 20,
      effects: [{ type: 'morale_damage', value: 20 }],
      description: 'Induz medo paralisante'
    },
    {
      name: 'Psychic Drain',
      multiplier: 0.2,
      energyCost: 20,
      effects: [{ type: 'energy_drain', value: 20 }],
      description: 'Drena energia mental'
    },
    {
      name: 'Mental Crush',
      multiplier: 0.32,
      energyCost: 28,
      effects: [
        { type: 'resistance_pierce', value: 0.25 },
        { type: 'morale_damage', value: 12 }
      ],
      description: 'Esmaga a mente do inimigo'
    },
  ],

  Dark: [
    {
      name: 'Black Hole',
      multiplier: 0.3,
      energyCost: 25,
      effects: [{ type: 'resistance_pierce', value: 0.25 }],
      description: 'Buraco negro que consome defesas'
    },
    {
      name: 'Blackout',
      multiplier: 0.15,
      energyCost: 20,
      effects: [
        { type: 'morale_damage', value: 15 },
        { type: 'debuff_agility', value: 15, duration: 2 }
      ],
      description: 'Escuridão total que confunde'
    },
    {
      name: 'Invisible Punch',
      multiplier: 0.2,
      energyCost: 15,
      effects: [{ type: 'energy_drain', value: 15 }],
      description: 'Soco invisível'
    },
    {
      name: 'Void Strike',
      multiplier: 0.33,
      energyCost: 27,
      effects: [
        { type: 'resistance_pierce', value: 0.2 },
        { type: 'energy_drain', value: 10 }
      ],
      description: 'Ataque do vazio'
    },
  ],

  Ancient: [
    {
      name: 'Titanic Strike',
      multiplier: 0.4,
      energyCost: 30,
      effects: [{ type: 'resistance_pierce', value: 0.2 }],
      description: 'Golpe titânico de poder ancestral'
    },
    {
      name: 'Dark Pulse',
      multiplier: 0.35,
      energyCost: 25,
      effects: [{ type: 'morale_damage', value: 15 }],
      description: 'Pulso de energia sombria'
    },
    {
      name: 'Ancient Roar',
      multiplier: 0.2,
      energyCost: 15,
      effects: [
        { type: 'morale_damage', value: 25 },
        { type: 'debuff_agility', value: 20, duration: 3 }
      ],
      description: 'Rugido milenar que paralisa'
    },
    {
      name: 'Eternal Crush',
      multiplier: 0.45,
      energyCost: 35,
      effects: [
        { type: 'resistance_pierce', value: 0.35 },
        { type: 'lifesteal', value: 0.3 }
      ],
      description: 'Esmagamento eterno'
    },
  ],

  Blutaristokrat: [
    {
      name: 'Blood Price',
      multiplier: 0.8,
      energyCost: 0,
      hpCost: 30,
      effects: [
        { type: 'low_accuracy', chance: 0.3 },
        { type: 'lifesteal', value: 2.0 },
        { type: 'critical', chance: 0.4 }
      ],
      description: 'Sacrifica sangue por poder brutal'
    },
    {
      name: 'Crimson Strike',
      multiplier: 0.75,
      energyCost: 0,
      hpCost: 25,
      effects: [
        { type: 'low_accuracy', chance: 0.3 },
        { type: 'lifesteal', value: 2.0 },
        { type: 'resistance_pierce', value: 0.3 }
      ],
      description: 'Golpe carmesim que ignora armadura'
    },
    {
      name: 'Sanguine Fury',
      multiplier: 0.9,
      energyCost: 0,
      hpCost: 40,
      effects: [
        { type: 'low_accuracy', chance: 0.3 },
        { type: 'lifesteal', value: 2.0 },
        { type: 'critical', chance: 0.5 }
      ],
      description: 'Fúria sanguínea devastadora'
    },
    {
      name: "Noble's Wrath",
      multiplier: 0.7,
      energyCost: 0,
      hpCost: 20,
      effects: [
        { type: 'low_accuracy', chance: 0.3 },
        { type: 'lifesteal', value: 2.0 }
      ],
      description: 'Ira do nobre'
    },
  ],

  Puppeteer: [
    {
      name: 'Blood Command',
      multiplier: 0.25,
      energyCost: 28,
      effects: [{ type: 'morale_damage', value: 25 }],
      description: 'Comando de sangue que domina a mente'
    },
    {
      name: 'Mind Control',
      multiplier: 0.3,
      energyCost: 30,
      effects: [{ type: 'morale_damage', value: 20 }],
      description: 'Controle mental absoluto'
    },
    {
      name: 'Marionette Strings',
      multiplier: 0.2,
      energyCost: 25,
      effects: [
        { type: 'morale_damage', value: 30 },
        { type: 'debuff_resistance', value: 0.15, duration: 3 }
      ],
      description: 'Cordas invisíveis manipulam o inimigo'
    },
    {
      name: 'Will Breaker',
      multiplier: 0.35,
      energyCost: 32,
      effects: [
        { type: 'morale_damage', value: 35 },
        { type: 'resistance_pierce', value: 0.25 },
        { type: 'instant_death_if_zero_morale' }
      ],
      description: 'Quebra a vontade completamente - pode matar instantaneamente'
    },
  ],

  Chimera: [
    {
      name: 'Adaptive Strike',
      multiplier: 0.35,
      energyCost: 25,
      effects: [],
      description: 'Ataque que se adapta ao inimigo'
    },
    {
      name: 'Mimic Assault',
      multiplier: 0.4,
      energyCost: 28,
      effects: [{ type: 'resistance_pierce', value: 0.15 }],
      description: 'Imita e supera o oponente'
    },
    {
      name: 'Trait Theft',
      multiplier: 0.3,
      energyCost: 22,
      effects: [{ type: 'morale_damage', value: 15 }],
      description: 'Rouba características do inimigo'
    },
    {
      name: 'Evolution Burst',
      multiplier: 0.45,
      energyCost: 35,
      effects: [{ type: 'resistance_pierce', value: 0.2 }],
      description: 'Explosão evolutiva'
    },
  ],

  // ==================== LOBISOMENS ====================

  Crinos: [
    {
      name: 'Crushing Maul',
      multiplier: 0.4,
      energyCost: 30,
      effects: [{ type: 'regeneration', value: 0.03, duration: 1 }],
      description: 'Malho esmagador que regenera'
    },
    {
      name: 'Rending Claws',
      multiplier: 0.35,
      energyCost: 25,
      effects: [{ type: 'regeneration', value: 0.03, duration: 1 }],
      description: 'Garras dilacerantes'
    },
    {
      name: 'Brutal Charge',
      multiplier: 0.38,
      energyCost: 28,
      effects: [{ type: 'regeneration', value: 0.03, duration: 1 }],
      description: 'Investida brutal'
    },
    {
      name: "Titan's Fury",
      multiplier: 0.42,
      energyCost: 32,
      effects: [
        { type: 'resistance_pierce', value: 0.15 },
        { type: 'regeneration', value: 0.03, duration: 1 }
      ],
      description: 'Fúria titânica'
    },
  ],

  'Flesh Eater': [
    {
      name: 'Savage Bite',
      multiplier: 0.45,
      energyCost: 25,
      effects: [
        { type: 'lifesteal', value: 0.4 },
        { type: 'morale_cost', value: 7 }
      ],
      description: 'Mordida selvagem - perde sanidade ao atacar'
    },
    {
      name: 'Feral Rend',
      multiplier: 0.4,
      energyCost: 22,
      effects: [
        { type: 'lifesteal', value: 0.35 },
        { type: 'morale_cost', value: 6 }
      ],
      description: 'Rasga carne - perde sanidade'
    },
    {
      name: 'Blood Frenzy',
      multiplier: 0.5,
      energyCost: 30,
      effects: [
        { type: 'lifesteal', value: 0.5 },
        { type: 'morale_cost', value: 10 }
      ],
      description: 'Frenesi sanguinário - grande perda de sanidade'
    },
    {
      name: 'Devour',
      multiplier: 0.35,
      energyCost: 20,
      effects: [
        { type: 'lifesteal', value: 0.6 },
        { type: 'morale_cost', value: 5 }
      ],
      description: 'Devora o inimigo'
    },
  ],

  Stalker: [
    {
      name: 'Ambush Strike',
      multiplier: 0.5,
      energyCost: 30,
      effects: [],
      description: 'Ataque de emboscada - bônus no primeiro golpe'
    },
    {
      name: 'Silent Takedown',
      multiplier: 0.3,
      energyCost: 20,
      effects: [],
      description: 'Execução silenciosa'
    },
    {
      name: 'Calculated Strike',
      multiplier: 0.35,
      energyCost: 25,
      effects: [],
      description: 'Golpe calculado'
    },
    {
      name: "Hunter's Mark",
      multiplier: 0.25,
      energyCost: 18,
      effects: [
        { type: 'debuff_agility', value: 15, duration: 3 },
        { type: 'debuff_resistance', value: 0.1, duration: 3 }
      ],
      description: 'Marca a presa para ataques futuros'
    },
  ],

  Lupus: [
    {
      name: 'Swift Bite',
      multiplier: 0.25,
      energyCost: 15,
      effects: [],
      description: 'Mordida veloz'
    },
    {
      name: 'Evasive Strike',
      multiplier: 0.28,
      energyCost: 18,
      effects: [{ type: 'buff_dodge', value: 0.2, duration: 1 }],
      description: 'Ataque evasivo'
    },
    {
      name: 'Lightning Pounce',
      multiplier: 0.32,
      energyCost: 22,
      effects: [{ type: 'buff_dodge', value: 0.15, duration: 1 }],
      description: 'Bote relâmpago'
    },
    {
      name: 'Blur Assault',
      multiplier: 0.3,
      energyCost: 20,
      effects: [{ type: 'buff_dodge', value: 0.25, duration: 2 }],
      description: 'Assalto borrado - difícil de contra-atacar'
    },
  ],

  Howler: [
    {
      name: 'Terrifying Howl',
      multiplier: 0.15,
      energyCost: 20,
      effects: [
        { type: 'morale_damage', value: 25 },
        { type: 'energy_drain', value: 20 }
      ],
      description: 'Uivo aterrorizante'
    },
    {
      name: 'Paralyzing Roar',
      multiplier: 0.2,
      energyCost: 25,
      effects: [
        { type: 'morale_damage', value: 30 },
        { type: 'debuff_agility', value: 25, duration: 2 }
      ],
      description: 'Rugido paralisante'
    },
    {
      name: 'Pack Call',
      multiplier: 0.1,
      energyCost: 15,
      effects: [],
      description: 'Chamado da matilha - fortalece'
    },
    {
      name: 'Dread Scream',
      multiplier: 0.25,
      energyCost: 28,
      effects: [
        { type: 'morale_damage', value: 35 },
        { type: 'energy_drain', value: 25 }
      ],
      description: 'Grito de pavor absoluto'
    },
  ],

  // ==================== CAÇADORES ====================

  Sniper: [
    {
      name: 'Precision Shot',
      multiplier: 0.45,
      energyCost: 30,
      effects: [
        { type: 'resistance_pierce', value: 0.3 },
        { type: 'unavoidable', chance: 0.8 }
      ],
      description: 'Tiro preciso - difícil de esquivar'
    },
    {
      name: 'Armor Piercing Round',
      multiplier: 0.5,
      energyCost: 35,
      effects: [
        { type: 'resistance_pierce', value: 0.5 },
        { type: 'unavoidable', chance: 0.9 }
      ],
      description: 'Munição perfurante - ignora armadura'
    },
    {
      name: 'Headshot',
      multiplier: 0.55,
      energyCost: 40,
      effects: [
        { type: 'resistance_pierce', value: 0.4 },
        { type: 'unavoidable', chance: 0.95 },
        { type: 'critical', chance: 0.3 }
      ],
      description: 'Tiro na cabeça - letal'
    },
    {
      name: 'Suppressing Fire',
      multiplier: 0.35,
      energyCost: 25,
      effects: [
        { type: 'resistance_pierce', value: 0.25 },
        { type: 'morale_damage', value: 10 }
      ],
      description: 'Fogo supressivo'
    },
  ],

  Liebert: [
    {
      name: 'Psychological Warfare',
      multiplier: 0.2,
      energyCost: 25,
      effects: [{ type: 'morale_damage', value: 30 }],
      description: 'Guerra psicológica devastadora'
    },
    {
      name: 'Mind Games',
      multiplier: 0.25,
      energyCost: 28,
      effects: [
        { type: 'morale_damage', value: 25 },
        { type: 'fear_based_damage' }
      ],
      description: 'Jogos mentais - dano baseado no medo'
    },
    {
      name: 'Terror Inducement',
      multiplier: 0.15,
      energyCost: 20,
      effects: [{ type: 'morale_damage', value: 40 }],
      description: 'Induz terror puro'
    },
    {
      name: 'Fear Amplification',
      multiplier: 0.3,
      energyCost: 30,
      effects: [
        { type: 'morale_damage', value: 20 },
        { type: 'fear_based_damage' }
      ],
      description: 'Amplifica o medo - pode matar de terror'
    },
  ],

  Alchemist: [
    {
      name: 'Silver Bomb',
      multiplier: 0.3,
      energyCost: 25,
      effects: [{ type: 'debuff_resistance', value: 0.15, duration: 99 }],
      description: 'Bomba de prata - enfraquece permanentemente'
    },
    {
      name: 'Fire Flask',
      multiplier: 0.35,
      energyCost: 28,
      effects: [{ type: 'damage_over_time', value: 0.05, duration: 3 }],
      description: 'Frasco de fogo - queima por turnos'
    },
    {
      name: 'Poison Dart',
      multiplier: 0.25,
      energyCost: 22,
      effects: [
        { type: 'debuff_speed', value: 30, duration: 99 },
        { type: 'debuff_agility', value: 20, duration: 99 }
      ],
      description: 'Dardo venenoso - debilita permanentemente'
    },
    {
      name: 'Holy Water Splash',
      multiplier: 0.28,
      energyCost: 24,
      effects: [{ type: 'debuff_resistance', value: 0.1, duration: 99 }],
      description: 'Água benta - queima criaturas sobrenaturais'
    },
  ],

  'The Bait': [
    {
      name: 'Defensive Stance',
      multiplier: 0.05,
      energyCost: 10,
      effects: [
        { type: 'damage_accumulate', value: 1.0 },
        { type: 'buff_resistance', value: 0.1, duration: 1 }
      ],
      description: 'Postura defensiva - acumula dano recebido'
    },
    {
      name: 'Counter Preparation',
      multiplier: 0.08,
      energyCost: 12,
      effects: [
        { type: 'damage_accumulate', value: 1.0 },
        { type: 'buff_resistance', value: 0.15, duration: 1 }
      ],
      description: 'Prepara contra-ataque'
    },
    {
      name: 'Endure',
      multiplier: 0.0,
      energyCost: 8,
      effects: [
        { type: 'damage_accumulate', value: 1.0 },
        { type: 'buff_resistance', value: 0.25, duration: 1 },
        { type: 'self_heal', value: 0.05 }
      ],
      description: 'Aguenta dano enquanto se cura'
    },
    {
      name: 'Devastating Counter',
      multiplier: 2.0,
      energyCost: 40,
      effects: [
        { type: 'accumulated_damage_release' },
        { type: 'resistance_pierce', value: 0.3 }
      ],
      description: 'Contra-ataque devastador - 2x do dano acumulado'
    },
  ],

  Trapper: [
    {
      name: 'Bear Trap',
      multiplier: 0.25,
      energyCost: 22,
      effects: [
        { type: 'immobilize', duration: 2 },
        { type: 'debuff_agility', value: 50, duration: 3 }
      ],
      description: 'Armadilha de urso - imobiliza'
    },
    {
      name: 'Net Launcher',
      multiplier: 0.2,
      energyCost: 20,
      effects: [
        { type: 'debuff_agility', value: 40, duration: 3 },
        { type: 'debuff_speed', value: 35, duration: 3 }
      ],
      description: 'Lançador de rede - prende o inimigo'
    },
    {
      name: 'Tripwire Explosive',
      multiplier: 0.35,
      energyCost: 28,
      effects: [
        { type: 'debuff_agility', value: 30, duration: 2 },
        { type: 'resistance_pierce', value: 0.2 }
      ],
      description: 'Explosivo com armadilha'
    },
    {
      name: 'Cage Drop',
      multiplier: 0.3,
      energyCost: 25,
      effects: [
        { type: 'immobilize', duration: 3 },
        { type: 'morale_damage', value: 20 }
      ],
      description: 'Jaula que cai - aprisiona completamente'
    },
  ],
};

/**
 * Retorna os movimentos para um arquétipo específico
 */
export function getMovesForArchetype(archetype: Archetype): Attack[] {
  return MOVES[archetype] || [];
}

/**
 * Descrições dos arquétipos
 */
export const ARCHETYPE_DESCRIPTIONS: Record<Archetype, string> = {
  // Vampiros
  Classic: 'Vampiro tradicional equilibrado com mordidas e hipnose',
  Bat: 'Vampiro ágil com ataques aéreos e drenagem',
  Dark: 'Mestre das sombras que ignora defesas',
  Psychic: 'Ataca a mente do inimigo com poder psíquico',
  Bestial: 'Vampiro selvagem com ataques brutais',
  Real: 'Aristocrata refinado e preciso',
  Ancient: 'Vampiro milenar com poder ancestral',
  Blutaristokrat: 'Sacrifica sangue por dano extremo - impreciso mas letal',
  Puppeteer: 'Controla mentes e quebra vontades - pode matar de terror',
  Chimera: 'Criatura adaptável que evolui em combate',

  // Lobisomens
  Crinos: 'Forma de guerra que regenera a cada ataque',
  'Flesh Eater': 'Devora inimigos mas perde sanidade',
  Stalker: 'Caçador silencioso com emboscadas letais',
  Lupus: 'Lobo veloz e evasivo',
  Howler: 'Aterroriza com uivos sobrenaturais',

  // Caçadores
  Sniper: 'Atirador de elite - tiros impossíveis de esquivar',
  Liebert: 'Mestre da guerra psicológica',
  Alchemist: 'Usa química e magia para enfraquecer permanentemente',
  'The Bait': 'Tanque que acumula dano e contra-ataca brutalmente',
  Trapper: 'Especialista em armadilhas e imobilização',
};
