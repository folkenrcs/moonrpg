import { useState } from 'react';
import type { GameScreen, Character, GameState } from './lib/types';
import { MenuScreen } from './components/screens/MenuScreen';
import { CharacterCreation } from './components/screens/CharacterCreation';
import { ExploringScreen } from './components/screens/ExploringScreen';
import { CombatScreen } from './components/screens/CombatScreen';
import { VictoryScreen } from './components/screens/VictoryScreen';
import { DefeatScreen } from './components/screens/DefeatScreen';

function App() {
  const [gameState, setGameState] = useState<GameState>({
    screen: 'menu',
    player: null,
    enemy: null,
    combatLog: [],
    isPlayerTurn: true,
  });

  const updateGameState = (updates: Partial<GameState>) => {
    setGameState((prev) => ({ ...prev, ...updates }));
  };

  const goToScreen = (screen: GameScreen) => {
    setGameState((prev) => ({ ...prev, screen }));
  };

  const setPlayer = (player: Character) => {
    setGameState((prev) => ({ ...prev, player }));
  };

  const setEnemy = (enemy: Character) => {
    setGameState((prev) => ({ ...prev, enemy }));
  };

  const renderScreen = () => {
    switch (gameState.screen) {
      case 'menu':
        return <MenuScreen onNewGame={() => goToScreen('character-creation')} onContinue={() => goToScreen('exploring')} />;

      case 'character-creation':
        return (
          <CharacterCreation
            onComplete={(character) => {
              setPlayer(character);
              goToScreen('exploring');
            }}
            onBack={() => goToScreen('menu')}
          />
        );

      case 'exploring':
        return (
          <ExploringScreen
            player={gameState.player!}
            onEncounter={(enemy) => {
              setEnemy(enemy);
              goToScreen('combat');
            }}
            onCharacterSheet={() => goToScreen('character-sheet')}
          />
        );

      case 'combat':
        return (
          <CombatScreen
            player={gameState.player!}
            enemy={gameState.enemy!}
            onVictory={(updatedPlayer) => {
              setPlayer(updatedPlayer);
              goToScreen('victory');
            }}
            onDefeat={() => goToScreen('defeat')}
          />
        );

      case 'victory':
        return (
          <VictoryScreen
            player={gameState.player!}
            enemy={gameState.enemy!}
            onContinue={() => {
              setEnemy(null);
              goToScreen('exploring');
            }}
          />
        );

      case 'defeat':
        return <DefeatScreen onRestart={() => goToScreen('menu')} />;

      default:
        return <MenuScreen onNewGame={() => goToScreen('character-creation')} onContinue={() => goToScreen('exploring')} />;
    }
  };

  return <div className="app">{renderScreen()}</div>;
}

export default App;
