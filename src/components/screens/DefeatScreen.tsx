import { deleteSave } from '../../lib/storage';

interface DefeatScreenProps {
  onRestart: () => void;
}

export function DefeatScreen({ onRestart }: DefeatScreenProps) {
  const handleRestart = () => {
    if (confirm('Deseja deletar o save e recomeçar?')) {
      deleteSave();
      onRestart();
    }
  };

  return (
    <div className="defeat-screen" style={{ maxWidth: '600px', width: '100%', textAlign: 'center' }}>
      <h1 style={{ fontSize: '48px', color: 'var(--blood-red-light)', marginBottom: '24px' }}>
        💀 DERROTA
      </h1>

      <div className="panel">
        <h2>Você foi derrotado...</h2>
        <p style={{ marginTop: '16px', fontSize: '18px', opacity: 0.8 }}>
          A escuridão o consumiu.
        </p>

        <button
          className="btn btn-primary"
          onClick={handleRestart}
          style={{ marginTop: '32px', width: '100%', padding: '20px', fontSize: '20px' }}
        >
          Recomeçar
        </button>
      </div>
    </div>
  );
}
