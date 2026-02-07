import { hasSave, getSaveInfo } from '../../lib/storage';

interface MenuScreenProps {
  onNewGame: () => void;
  onContinue: () => void;
}

export function MenuScreen({ onNewGame, onContinue }: MenuScreenProps) {
  const saveExists = hasSave();
  const saveInfo = getSaveInfo();

  return (
    <div className="menu-screen" style={{ textAlign: 'center', maxWidth: '600px' }}>
      <h1 style={{ fontSize: '48px', marginBottom: '16px', color: 'var(--blood-red-light)' }}>
        🌙 MOON RPG
      </h1>
      <p style={{ fontSize: '20px', marginBottom: '40px', color: 'var(--text-secondary)' }}>
        Hunters • Vampires • Werewolves
      </p>

      <div className="panel">
        <h2 style={{ marginBottom: '24px' }}>Menu Principal</h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <button className="btn btn-primary" onClick={onNewGame}>
            Novo Jogo
          </button>

          {saveExists && (
            <button className="btn btn-secondary" onClick={onContinue}>
              Continuar
              {saveInfo && (
                <div style={{ fontSize: '12px', marginTop: '8px', opacity: 0.7 }}>
                  {saveInfo.playerName} - Nível {saveInfo.level}
                </div>
              )}
            </button>
          )}
        </div>
      </div>

      <div style={{ marginTop: '40px', fontSize: '14px', color: 'var(--text-secondary)' }}>
        <p>Sistema unificado combinando os melhores elementos:</p>
        <p>⚔️ Combate sofisticado • 📈 Progressão completa • 🎯 20 arquétipos únicos</p>
      </div>
    </div>
  );
}
