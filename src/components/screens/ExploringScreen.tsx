import type { Character } from '../../lib/types';
import { createRandomEnemy } from '../../lib/gameUtils';
import { getProgressionInfo } from '../../lib/progression';
import { saveGame } from '../../lib/storage';

interface ExploringScreenProps {
  player: Character;
  onEncounter: (enemy: Character) => void;
  onCharacterSheet: () => void;
}

export function ExploringScreen({ player, onEncounter, onCharacterSheet }: ExploringScreenProps) {
  const progInfo = getProgressionInfo(player);

  const handleExplore = () => {
    const enemy = createRandomEnemy(player.power);
    onEncounter(enemy);
  };

  const handleSave = () => {
    const success = saveGame(player);
    alert(success ? '✅ Jogo salvo com sucesso!' : '❌ Erro ao salvar');
  };

  return (
    <div className="exploring-screen" style={{ maxWidth: '800px', width: '100%' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '24px' }}>🌙 Explorando a Noite</h1>

      {/* Player Info */}
      <div className="panel">
        <h2>{player.name}</h2>
        <p>
          {player.race === 'vampire' ? '🧛' : player.race === 'werewolf' ? '🐺' : '⚔️'} {player.archetype} | Rank: {player.rank}
        </p>

        <div style={{ marginTop: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span>Nível {player.level}</span>
            <span>{player.xp} / {progInfo.xpForNextLevel} XP</span>
          </div>
          <div className="stat-bar">
            <div className="stat-bar-fill xp" style={{ width: `${progInfo.progressPercent}%` }}>
              {progInfo.progressPercent.toFixed(0)}%
            </div>
          </div>

          <div style={{ marginTop: '16px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            <div>
              <strong>HP:</strong> {player.health.toFixed(0)} / {player.maxHealth}
              <div className="stat-bar">
                <div className="stat-bar-fill health" style={{ width: `${(player.health / player.maxHealth) * 100}%` }} />
              </div>
            </div>
            <div>
              <strong>Energia:</strong> {player.energy} / {player.maxEnergy}
              <div className="stat-bar">
                <div className="stat-bar-fill energy" style={{ width: `${(player.energy / player.maxEnergy) * 100}%` }} />
              </div>
            </div>
          </div>

          <div style={{ marginTop: '16px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', fontSize: '14px' }}>
            <div>💰 Ouro: {player.gold}</div>
            <div>☠️ Kills: {player.killCount}</div>
            <div>⚡ Poder: {player.power}</div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '24px' }}>
        <button className="btn btn-primary" onClick={handleExplore} style={{ padding: '24px', fontSize: '18px' }}>
          🔍 Explorar
          <div style={{ fontSize: '12px', marginTop: '8px', opacity: 0.8 }}>Procurar por inimigos</div>
        </button>
        <button className="btn btn-secondary" onClick={handleSave} style={{ padding: '24px', fontSize: '18px' }}>
          💾 Salvar
          <div style={{ fontSize: '12px', marginTop: '8px', opacity: 0.8' }}>Salvar progresso</div>
        </button>
      </div>
    </div>
  );
}
