/**
 * SISTEMA DE SAVE/LOAD
 * Persistência em localStorage
 */

import type { Character } from './types';

const SAVE_KEY = 'moon-rpg-save';

export interface SaveData {
  player: Character;
  timestamp: number;
  version: string;
}

/**
 * Salva o personagem do jogador
 */
export function saveGame(player: Character): boolean {
  try {
    const saveData: SaveData = {
      player,
      timestamp: Date.now(),
      version: '1.0.0',
    };

    localStorage.setItem(SAVE_KEY, JSON.stringify(saveData));
    return true;
  } catch (error) {
    console.error('Erro ao salvar jogo:', error);
    return false;
  }
}

/**
 * Carrega o personagem salvo
 */
export function loadGame(): Character | null {
  try {
    const data = localStorage.getItem(SAVE_KEY);
    if (!data) return null;

    const saveData: SaveData = JSON.parse(data);
    return saveData.player;
  } catch (error) {
    console.error('Erro ao carregar jogo:', error);
    return null;
  }
}

/**
 * Verifica se existe um save
 */
export function hasSave(): boolean {
  return localStorage.getItem(SAVE_KEY) !== null;
}

/**
 * Deleta o save
 */
export function deleteSave(): void {
  localStorage.removeItem(SAVE_KEY);
}

/**
 * Obtém informações do save sem carregá-lo completamente
 */
export function getSaveInfo(): { timestamp: number; playerName: string; level: number } | null {
  try {
    const data = localStorage.getItem(SAVE_KEY);
    if (!data) return null;

    const saveData: SaveData = JSON.parse(data);
    return {
      timestamp: saveData.timestamp,
      playerName: saveData.player.name,
      level: saveData.player.level,
    };
  } catch (error) {
    return null;
  }
}
