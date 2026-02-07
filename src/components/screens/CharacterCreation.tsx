import { useState } from 'react';
import type { Race, Rank, Archetype, Character } from '../../lib/types';
import { getAvailableRanks, getAvailableArchetypes } from '../../lib/types';
import { createCharacter } from '../../lib/gameUtils';
import { ARCHETYPE_DESCRIPTIONS } from '../../lib/movesets';
import { saveGame } from '../../lib/storage';

interface CharacterCreationProps {
  onComplete: (character: Character) => void;
  onBack: () => void;
}

export function CharacterCreation({ onComplete, onBack }: CharacterCreationProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [name, setName] = useState('');
  const [race, setRace] = useState<Race | null>(null);
  const [rank, setRank] = useState<Rank | null>(null);
  const [archetype, setArchetype] = useState<Archetype | null>(null);

  const handleRaceSelect = (selectedRace: Race) => {
    setRace(selectedRace);
    setRank(null);
    setArchetype(null);
    setStep(2);
  };

  const handleRankSelect = (selectedRank: Rank) => {
    setRank(selectedRank);
    setArchetype(null);
    setStep(3);
  };

  const handleArchetypeSelect = (selectedArchetype: Archetype) => {
    setArchetype(selectedArchetype);
    setStep(4);
  };

  const handleFinish = () => {
    if (!name || !race || !rank || !archetype) return;

    const character = createCharacter(name, race, rank, archetype);
    saveGame(character);
    onComplete(character);
  };

  const canProceed = () => {
    if (step === 1) return race !== null;
    if (step === 2) return rank !== null;
    if (step === 3) return archetype !== null;
    if (step === 4) return name.trim().length > 0;
    return false;
  };

  return (
    <div className="character-creation" style={{ maxWidth: '800px', width: '100%' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '32px' }}>Criar Personagem</h1>

      {/* Passo 1: Raça */}
      {step === 1 && (
        <div className="panel">
          <h2>Escolha sua Raça</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginTop: '24px' }}>
            <button className="btn" onClick={() => handleRaceSelect('vampire')}>
              🧛 Vampiro
            </button>
            <button className="btn" onClick={() => handleRaceSelect('werewolf')}>
              🐺 Lobisomem
            </button>
            <button className="btn" onClick={() => handleRaceSelect('hunter')}>
              ⚔️ Caçador
            </button>
          </div>
        </div>
      )}

      {/* Passo 2: Rank */}
      {step === 2 && race && (
        <div className="panel">
          <h2>Escolha seu Rank ({race === 'vampire' ? '🧛 Vampiro' : race === 'werewolf' ? '🐺 Lobisomem' : '⚔️ Caçador'})</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginTop: '24px' }}>
            {getAvailableRanks(race).map((r) => (
              <button
                key={r}
                className={`btn ${rank === r ? 'btn-primary' : ''}`}
                onClick={() => handleRankSelect(r)}
              >
                {r}
              </button>
            ))}
          </div>
          <button className="btn btn-secondary" style={{ marginTop: '24px' }} onClick={() => setStep(1)}>
            Voltar
          </button>
        </div>
      )}

      {/* Passo 3: Arquétipo */}
      {step === 3 && race && rank && (
        <div className="panel">
          <h2>Escolha seu Arquétipo (Rank: {rank})</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '12px', marginTop: '24px', maxHeight: '400px', overflowY: 'auto' }}>
            {getAvailableArchetypes(race).map((arch) => (
              <button
                key={arch}
                className={`btn ${archetype === arch ? 'btn-primary' : ''}`}
                onClick={() => handleArchetypeSelect(arch)}
                style={{ textAlign: 'left', padding: '16px' }}
              >
                <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>{arch}</div>
                <div style={{ fontSize: '12px', opacity: 0.8, textTransform: 'none', letterSpacing: 'normal' }}>
                  {ARCHETYPE_DESCRIPTIONS[arch]}
                </div>
              </button>
            ))}
          </div>
          <button className="btn btn-secondary" style={{ marginTop: '24px' }} onClick={() => setStep(2)}>
            Voltar
          </button>
        </div>
      )}

      {/* Passo 4: Nome */}
      {step === 4 && race && rank && archetype && (
        <div className="panel">
          <h2>Nomeie seu Personagem</h2>
          <div style={{ marginTop: '24px' }}>
            <p style={{ marginBottom: '12px' }}>
              Raça: <strong>{race}</strong> | Rank: <strong>{rank}</strong> | Arquétipo: <strong>{archetype}</strong>
            </p>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Digite o nome do personagem"
              style={{
                width: '100%',
                padding: '12px',
                fontSize: '18px',
                background: 'var(--bg-darker)',
                border: '2px solid var(--border-color)',
                color: 'var(--text-primary)',
                fontFamily: 'Cinzel, serif',
              }}
              autoFocus
            />
          </div>
          <div style={{ display: 'flex', gap: '16px', marginTop: '24px' }}>
            <button className="btn btn-secondary" onClick={() => setStep(3)}>
              Voltar
            </button>
            <button
              className="btn btn-primary"
              onClick={handleFinish}
              disabled={!canProceed()}
              style={{ flex: 1 }}
            >
              Criar Personagem
            </button>
          </div>
        </div>
      )}

      <button className="btn btn-secondary" style={{ marginTop: '16px' }} onClick={onBack}>
        Cancelar
      </button>
    </div>
  );
}
