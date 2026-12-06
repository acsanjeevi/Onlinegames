// lib/gameRegistry.ts
export interface Game {
  id: string;
  icon: string;
  color: string;
  category: string;
}

export const GAMES: Game[] = [
  {
    id: 'quiz-arena',
    icon: '🧠',
    color: 'from-blue-200 to-blue-300',
    category: 'quiz',
  },
  {
    id: 'brain-quest',
    icon: '🔮',
    color: 'from-green-200 to-green-300',
    category: 'puzzle',
  },
  {
    id: 'memory-masters',
    icon: '🎴',
    color: 'from-pink-200 to-pink-300',
    category: 'memory',
  },
  {
    id: 'word-warriors',
    icon: '📚',
    color: 'from-amber-200 to-amber-300',
    category: 'words',
  },
];

export function getGameById(id: string): Game | undefined {
  return GAMES.find((game) => game.id === id);
}
