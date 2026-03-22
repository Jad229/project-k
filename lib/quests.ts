import type { Quest } from "@/types/quest";

export const quests: Quest[] = [
  {
    id: "1",
    title: "Get fit",
    description: "Walk for 15 minutes",
    difficulty: "easy",
    xp: 10,
  },
  {
    id: "2",
    title: "Code for 20 minutes",
    description: "Work on your project without distractions",
    difficulty: "medium",
    xp: 15,
  },
  {
    id: "3",
    title: "read",
    description: "read 10 pages of a book",
    difficulty: "easy",
    xp: 8,
  },
  {
    id: "4",
    title: "write",
    description: "write 100 words of a story",
    difficulty: "easy",
    xp: 10,
  },
  {
    id: "5",
    title: "meditate",
    description: "meditate for 15 minutes",
    difficulty: "easy",
    xp: 5,
  },
];

export function getQuestById(id: string): Quest | undefined {
  return quests.find((q) => q.id === id);
}
