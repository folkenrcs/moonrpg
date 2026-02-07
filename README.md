# 🌙 Moon RPG - Unified Edition

**RPG de Caçadores, Vampiros e Lobisomens**

Este projeto combina os **melhores elementos dos 3 protótipos** anteriores em um RPG completo com progressão e evolução do jogador.

## 🎯 Destaques do Sistema Unificado

### Do **Adventure RPG** 🎮
- ✅ Sistema de combate sofisticado com cálculos multi-fatoriais
- ✅ 25+ tipos de efeitos diferentes (buffs, debuffs, DoT, lifesteal, etc.)
- ✅ Mecânicas assimétricas únicas por arquétipo
- ✅ Anti-stalemate dinâmico (dano aumenta após turno 20)
- ✅ Sistema de moral psicológico (pode matar de terror)

### Do **Dream RPG** 🏗️
- ✅ Arquitetura TypeScript modular e limpa
- ✅ Sistema de rankings estruturado (6 ranks para vampiros)
- ✅ IA inimiga inteligente (escolhe melhor ataque baseado em INT)
- ✅ Geração procedural de nomes (3 estilos linguísticos)
- ✅ Processador de efeitos extensível

### Do **Sanguina RPG** 📈
- ✅ Sistema de Level Up funcional (níveis 1-20)
- ✅ XP quadrático (500 × level²)
- ✅ +10 em todos atributos por nível
- ✅ Recompensas escaláveis baseadas no inimigo
- ✅ Save/Load com localStorage
- ✅ Registro de vítimas e histórico

## 🎭 Conteúdo

### 3 Raças Jogáveis
- **🧛 Vampiros** - 10 arquétipos, 6 ranks (D → SS)
- **🐺 Lobisomens** - 5 arquétipos, 3 ranks (Omega → Alpha)
- **⚔️ Caçadores** - 5 arquétipos, 5 ranks (Recruit → Legendary)

### 20 Arquétipos Únicos

**Vampiros:**
- Classic, Bat, Dark, Psychic, Bestial, Real, Ancient
- **Blutaristokrat** - Sacrifica HP por dano extremo (impreciso)
- **Puppeteer** - Controla mentes e mata de terror
- **Chimera** - Criatura adaptável

**Lobisomens:**
- **Crinos** - Regenera a cada ataque
- **Flesh Eater** - Lifesteal massivo mas perde sanidade
- **Stalker** - Emboscadas letais
- **Lupus** - Veloz e evasivo
- **Howler** - Aterroriza com uivos

**Caçadores:**
- **Sniper** - Tiros impossíveis de esquivar
- **Liebert** - Guerra psicológica
- **Alchemist** - Enfraquece permanentemente
- **The Bait** - Tanque que contra-ataca brutalmente
- **Trapper** - Armadilhas e imobilização

### Sistema de Combate

**Mecânicas:**
- Turn-based com gerenciamento de energia
- Cálculo de dano considera: STR, AGI, SPD, INT, RES
- Sistema de esquiva baseado em agilidade
- 25+ tipos de efeitos composáveis
- Regeneração de energia por turno (8%)

**Efeitos Especiais:**
- Lifesteal, DoT, Energy Drain, Morale Damage
- Buffs/Debuffs de atributos
- Imobilização, Pierce de Resistência
- Críticos, Acertos Inevitáveis
- Mecânicas únicas (The Bait acumula dano, Blutaristokrat usa HP, etc.)

### Sistema de Progressão

**Level Up (1-20):**
- +10 em STR, AGI, SPD, INT, PER
- +1% Resistência (cap 90%)
- +10 HP máximo
- +5 Energia máxima
- Cura completa ao subir de nível

**XP Quadrático:**
- Nível 1→2: 500 XP
- Nível 10→11: 55.000 XP
- Nível 20: 200.000 XP total

**Recompensas de Vitória:**
- XP = 50 + (poder do inimigo × 0.5) + (nível × 20)
- Ouro = 30% do ouro inimigo + bônus aleatório
- Registro de vítimas com poder capturado

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+ instalado

### Instalação
```bash
cd moon-rpg-unified
npm install
```

### Executar
```bash
npm run dev
```

O jogo abrirá em `http://localhost:5173`

### Build para Produção
```bash
npm run build
npm run preview
```

## 📁 Estrutura do Projeto

```
moon-rpg-unified/
├── src/
│   ├── lib/                    # Lógica do jogo
│   │   ├── types.ts           # Tipos TypeScript
│   │   ├── movesets.ts        # Ataques por arquétipo
│   │   ├── gameUtils.ts       # Criação de personagens, dados de raças
│   │   ├── progression.ts     # Sistema de level up e XP
│   │   ├── effectProcessor.ts # Processador de efeitos
│   │   ├── combat.ts          # Sistema de combate
│   │   └── storage.ts         # Save/load
│   ├── components/
│   │   └── screens/           # Telas do jogo
│   │       ├── MenuScreen.tsx
│   │       ├── CharacterCreation.tsx
│   │       ├── ExploringScreen.tsx
│   │       ├── CombatScreen.tsx
│   │       ├── VictoryScreen.tsx
│   │       └── DefeatScreen.tsx
│   ├── App.tsx               # Roteamento de telas
│   ├── main.tsx              # Entry point
│   └── index.css             # Estilos globais
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🎮 Como Jogar

1. **Menu Principal** - Novo jogo ou continuar
2. **Criação de Personagem** - Escolha raça, rank, arquétipo e nome
3. **Exploração** - Procure inimigos, salve o jogo
4. **Combate** - Sistema turn-based, escolha ataques estrategicamente
5. **Vitória** - Ganhe XP e ouro, suba de nível
6. **Progressão** - Continue explorando e ficando mais forte

## 🔧 Próximas Expansões Sugeridas

### Curto Prazo
- [ ] Sistema de equipamentos (armas/armaduras)
- [ ] Skill tree (unlock de ataques especiais)
- [ ] Missões/Achievements

### Médio Prazo
- [ ] Dungeons (múltiplos inimigos sequenciais)
- [ ] Boss fights com mecânicas especiais
- [ ] Shop para gastar ouro

### Longo Prazo
- [ ] Modo PvP (multiplayer)
- [ ] Guild/Sistema social
- [ ] Prestige/New Game+

## 🏆 Comparativo com Protótipos Originais

| Aspecto | Adventure RPG | Dream RPG | Sanguina RPG | **Moon RPG Unified** |
|---------|---------------|-----------|--------------|----------------------|
| Sistema de Combate | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐ | **⭐⭐⭐⭐⭐** |
| Progressão | ⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | **⭐⭐⭐⭐⭐** |
| Arquitetura | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐ | **⭐⭐⭐⭐⭐** |
| Diversidade | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | **⭐⭐⭐⭐⭐** |
| Persistência | ⭐⭐ | ⭐⭐ | ⭐⭐⭐⭐⭐ | **⭐⭐⭐⭐⭐** |

## 📝 Notas Técnicas

- **TypeScript** strict mode para type safety
- **React 18** com hooks modernos
- **Vite** para build rápido
- **Framer Motion** ready (opcional)
- **localStorage** para persistência
- Arquitetura modular e extensível

## 👨‍💻 Desenvolvimento

Este projeto foi criado combinando os melhores elementos de 3 protótipos anteriores:
- **adventure_rpg/** - Sistema de combate sofisticado
- **dream-rpg/** - Arquitetura limpa e organizada
- **sanguina-rpg/** - Progressão funcional completa

O resultado é um RPG completo, funcional e pronto para expansão!

---

**Bom jogo! 🌙🧛🐺⚔️**
