export type Quest = {
    id: string;
    title: string;
    description: string;
    difficulty: "easy" | "medium" | "hard";
    xp: number;
  };