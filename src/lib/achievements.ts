export interface Achievement {
  key: string;
  name: string;
  description: string;
  icon: string;
  xpReward: number;
  condition: string;
}

export const achievements: Achievement[] = [
  {
    key: 'first_reading',
    name: 'Primeira Leitura',
    description: 'Complete seu primeiro capítulo da Bíblia',
    icon: '📖',
    xpReward: 50,
    condition: 'Ler 1 capítulo',
  },
  {
    key: 'week_streak',
    name: '7 Dias Seguidos',
    description: 'Leia a Bíblia por 7 dias consecutivos',
    icon: '🔥',
    xpReward: 200,
    condition: 'Sequência de 7 dias',
  },
  {
    key: 'month_streak',
    name: '30 Dias Fiéis',
    description: 'Leia a Bíblia por 30 dias consecutivos',
    icon: '⭐',
    xpReward: 1000,
    condition: 'Sequência de 30 dias',
  },
  {
    key: 'first_note',
    name: 'Escriba',
    description: 'Faça sua primeira anotação em um versículo',
    icon: '✍️',
    xpReward: 25,
    condition: 'Criar 1 nota',
  },
  {
    key: 'ten_notes',
    name: 'Estudioso',
    description: 'Faça 10 anotações nos versículos',
    icon: '📝',
    xpReward: 100,
    condition: 'Criar 10 notas',
  },
  {
    key: 'hundred_notes',
    name: 'Teólogo',
    description: 'Faça 100 anotações nos versículos',
    icon: '🎓',
    xpReward: 500,
    condition: 'Criar 100 notas',
  },
  {
    key: 'first_highlight',
    name: 'Destaque',
    description: 'Destaque seu primeiro versículo',
    icon: '🎨',
    xpReward: 15,
    condition: 'Destacar 1 versículo',
  },
  {
    key: 'genesis_complete',
    name: 'No Princípio',
    description: 'Complete a leitura de Gênesis',
    icon: '🌍',
    xpReward: 300,
    condition: 'Ler todos os capítulos de Gênesis',
  },
  {
    key: 'psalms_complete',
    name: 'Salmista',
    description: 'Complete a leitura de Salmos',
    icon: '🎵',
    xpReward: 500,
    condition: 'Ler todos os capítulos de Salmos',
  },
  {
    key: 'new_testament_start',
    name: 'Nova Aliança',
    description: 'Comece a ler o Novo Testamento',
    icon: '✝️',
    xpReward: 100,
    condition: 'Ler 1 capítulo do NT',
  },
  {
    key: 'ai_insight',
    name: 'Buscador',
    description: 'Use a IA para obter um insight sobre um versículo',
    icon: '💡',
    xpReward: 30,
    condition: 'Usar insight IA',
  },
  {
    key: 'first_study',
    name: 'Líder',
    description: 'Gere seu primeiro estudo para grupo',
    icon: '👥',
    xpReward: 75,
    condition: 'Gerar 1 estudo',
  },
];

export function getAchievementByKey(key: string): Achievement | undefined {
  return achievements.find((a) => a.key === key);
}

export function getUserLevel(totalXp: number): { level: number; name: string; nextLevelXp: number; progress: number } {
  const levels = [
    { level: 1, name: 'Discípulo', xp: 0 },
    { level: 2, name: 'Aprendiz', xp: 100 },
    { level: 3, name: 'Estudante', xp: 300 },
    { level: 4, name: 'Seguidor', xp: 600 },
    { level: 5, name: 'Devoto', xp: 1000 },
    { level: 6, name: 'Escriba', xp: 1500 },
    { level: 7, name: 'Mestre', xp: 2500 },
    { level: 8, name: 'Sábio', xp: 4000 },
    { level: 9, name: 'Profeta', xp: 6000 },
    { level: 10, name: 'Apóstolo', xp: 10000 },
  ];

  let currentLevel = levels[0];
  let nextLevel = levels[1];

  for (let i = 0; i < levels.length; i++) {
    if (totalXp >= levels[i].xp) {
      currentLevel = levels[i];
      nextLevel = levels[i + 1] || levels[i];
    }
  }

  const xpInCurrentLevel = totalXp - currentLevel.xp;
  const xpToNextLevel = nextLevel.xp - currentLevel.xp;
  const progress = xpToNextLevel > 0 ? (xpInCurrentLevel / xpToNextLevel) * 100 : 100;

  return {
    level: currentLevel.level,
    name: currentLevel.name,
    nextLevelXp: nextLevel.xp,
    progress: Math.min(progress, 100),
  };
}
