import type { Character } from '../../lib/types';
import { getProgressionInfo } from '../../lib/progression';

interface VictoryScreenProps {
  player: Character;
  enemy: Character;
  onContinue: () => void;
}

export function VictoryScreen({ player, enemy, onContinue }: VictoryScreenProps) {
  const progInfo = getProgressionInfo(player);

  return (
    <div className="victory-screen" style={{ maxWidth: '600px', width: '100%', textAlign: 'center' }}>
      <h1 style={{ fontSize: '48px', color: 'var(--gold)', marginBottom: '24px' }}>
        🏆 VITÓRIA!
      </h1>

      <div className="panel">
        <h2>{player.name} derrotou {enemy.name}!</h2>

        <div style={{ marginTop: '32px', textAlign: 'left' }}>
          <h3>Recompensas:</h3>
          <div style={{ marginTop: '16px', fontSize: '18px' }}>
            <div>⚡ Experiência ganha</div>
            <div>💰 Ouro saqueado</div>
            <div>☠️ Kill Count: {player.killCount}</div>
          </div>

          {progInfo.isMaxLevel ? (
            <div style={{ marginTop: '24px', padding: '16px', background: 'var(--gold)', color: 'var(--bg-dark)', fontWeight: 'bold' }}>
              ⭐ NÍVEL MÁXIMO ALCANÇADO! ⭐
            </div>
          ) : (
            <div style={{ marginTop: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span>Nível {player.level}</span>
                <span>{player.xp} / {progInfo.xpForNextLevel} XP</span>
              </div>
              <div className="stat-bar">
                <div className="stat-bar-fill xp" style={{ width: `${progInfo.progressPercent}%` }}>
                  {progInfo.progressPercent.toFixed(0)}%
                </div>
              </div>
            </div>
          )}

          <div style={{ marginTop: '24px', padding: '16px', background: 'var(--bg-darker)' }}>
            <div><strong>HP:</strong> {player.health.toFixed(0)} / {player.maxHealth}</div>
            <div><strong>Energia:</strong> {player.energy} / {player.maxEnergy}</div>
            <div><strong>Poder Total:</strong> {player.power}</div>
          </div>
        </div>

        <button
          className="btn btn-primary"
          onClick={onContinue}
          style={{ marginTop: '32px', width: '100%', padding: '20px', fontSize: '20px' }}
        >
          Continuar Explorando
        </button>
      </div>
    </div>
  );
}
