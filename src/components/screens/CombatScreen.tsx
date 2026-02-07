import { useState, useEffect } from 'react';
import type { Character, Attack, CombatLogEntry } from '../../lib/types';
import { executeAttack, getAvailableAttacks, selectEnemyAttack, isCombatOver, regenerateEnergy } from '../../lib/combat';
import { recordVictory, healAfterBattle } from '../../lib/progression';

interface CombatScreenProps {
  player: Character;
  enemy: Character;
  onVictory: (player: Character) => void;
  onDefeat: () => void;
}

export function CombatScreen({ player: player Initial, enemy: enemyInitial, onVictory, onDefeat }: CombatScreenProps) {
  const [player, setPlayer] = useState(playerInitial);
  const [enemy, setEnemy] = useState(enemyInitial);
  const [logs, setLogs] = useState<CombatLogEntry[]>([]);
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);

  useEffect(() => {
    setLogs([{
      id: crypto.randomUUID(),
      message: `⚔️ Combate iniciado! ${player.name} vs ${enemy.name}!`,
      type: 'system',
      timestamp: Date.now(),
    }]);
  }, []);

  useEffect(() => {
    const status = isCombatOver(player, enemy);
    if (status === 'player_won') {
      const updatedPlayer = recordVictory(player, enemy);
      const healed = healAfterBattle(updatedPlayer);
      onVictory(healed);
    } else if (status === 'enemy_won') {
      onDefeat();
    }
  }, [player.health, enemy.health]);

  const handlePlayerAttack = (attack: Attack) => {
    const result = executeAttack(player, enemy, attack, logs);
    const newLogs = [...logs];

    setPlayer(regenerateEnergy(result.attacker));
    setEnemy(result.defender);
    setLogs(newLogs);
    setIsPlayerTurn(false);

    // Turno do inimigo após 1 segundo
    setTimeout(() => {
      handleEnemyTurn(result.defender);
    }, 1000);
  };

  const handleEnemyTurn = (currentEnemy: Character) => {
    const enemyAttack = selectEnemyAttack(currentEnemy);
    if (!enemyAttack) {
      setLogs(prev => [...prev, {
        id: crypto.randomUUID(),
        message: `${currentEnemy.name} não tem energia para atacar!`,
        type: 'system',
        timestamp: Date.now(),
      }]);
      setIsPlayerTurn(true);
      return;
    }

    const result = executeAttack(currentEnemy, player, enemyAttack, logs);
    setEnemy(regenerateEnergy(result.attacker));
    setPlayer(result.defender);
    setLogs(prev => [...prev]);
    setIsPlayerTurn(true);
  };

  const availableAttacks = getAvailableAttacks(player);

  return (
    <div className="combat-screen" style={{ maxWidth: '1000px', width: '100%' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '24px' }}>⚔️ Combate</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        {/* Player */}
        <div className="panel">
          <h2>{player.name}</h2>
          <p style={{ fontSize: '14px', opacity: 0.8 }}>{player.archetype} ({player.rank})</p>

          <div style={{ marginTop: '16px' }}>
            <div><strong>HP:</strong> {player.health.toFixed(0)} / {player.maxHealth}</div>
            <div className="stat-bar">
              <div className="stat-bar-fill health" style={{ width: `${(player.health / player.maxHealth) * 100}%` }} />
            </div>

            <div style={{ marginTop: '8px' }}><strong>Energia:</strong> {player.energy} / {player.maxEnergy}</div>
            <div className="stat-bar">
              <div className="stat-bar-fill energy" style={{ width: `${(player.energy / player.maxEnergy) * 100}%` }} />
            </div>

            <div style={{ marginTop: '8px' }}><strong>Moral:</strong> {player.morale} / {player.maxMorale}</div>
            <div className="stat-bar">
              <div className="stat-bar-fill morale" style={{ width: `${(player.morale / player.maxMorale) * 100}%` }} />
            </div>
          </div>
        </div>

        {/* Enemy */}
        <div className="panel">
          <h2>{enemy.name}</h2>
          <p style={{ fontSize: '14px', opacity: 0.8 }}>{enemy.archetype} ({enemy.rank})</p>

          <div style={{ marginTop: '16px' }}>
            <div><strong>HP:</strong> {enemy.health.toFixed(0)} / {enemy.maxHealth}</div>
            <div className="stat-bar">
              <div className="stat-bar-fill health" style={{ width: `${(enemy.health / enemy.maxHealth) * 100}%` }} />
            </div>

            <div style={{ marginTop: '8px' }}><strong>Energia:</strong> {enemy.energy} / {enemy.maxEnergy}</div>
            <div className="stat-bar">
              <div className="stat-bar-fill energy" style={{ width: `${(enemy.energy / enemy.maxEnergy) * 100}%` }} />
            </div>

            <div style={{ marginTop: '8px' }}><strong>Moral:</strong> {enemy.morale} / {enemy.maxMorale}</div>
            <div className="stat-bar">
              <div className="stat-bar-fill morale" style={{ width: `${(enemy.morale / enemy.maxMorale) * 100}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* Combat Log */}
      <div className="combat-log" style={{ marginTop: '24px' }}>
        {logs.map((log) => (
          <div key={log.id} className={`log-entry log-${log.type}`}>
            {log.message}
          </div>
        ))}
      </div>

      {/* Actions */}
      {isPlayerTurn && (
        <div style={{ marginTop: '24px' }}>
          <h3>Seus Ataques:</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', marginTop: '16px' }}>
            {availableAttacks.map((attack, idx) => (
              <button
                key={idx}
                className="btn"
                onClick={() => handlePlayerAttack(attack)}
                style={{ textAlign: 'left', padding: '16px' }}
              >
                <div style={{ fontWeight: 'bold' }}>{attack.name}</div>
                <div style={{ fontSize: '12px', opacity: 0.7, marginTop: '4px' }}>
                  Energia: {attack.energyCost} | Multiplicador: {attack.multiplier}x
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {!isPlayerTurn && (
        <div className="panel" style={{ marginTop: '24px', textAlign: 'center', padding: '32px' }}>
          <h3>⏳ Turno do Inimigo...</h3>
        </div>
      )}
    </div>
  );
}
