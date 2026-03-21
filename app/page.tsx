import { Quest } from "@/types/quest";

const quests: Quest[] = [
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

export default function Home() {
  return (
    <main className="p-6 space-y-4">
      <h1 className="text-7xl font-bold">PROJECT K // INITIATING...</h1>

      <div className="space-y-3">
        {quests.map((quest) => (
          <div
            key={quest.id}
            className="border p-4 shadow-sm"
          >
            <h2 className="text-3xl font-semibold">{quest.title}</h2>
            <p className="text-sm text-gray-600">
              {quest.description}
            </p>

            <div className="flex justify-between mt-2 text-sm">
              <span>Difficulty: {quest.difficulty}</span>
              <span className="text-blue-400">+{quest.xp} xp</span>
            </div>

            <button className="mt-3 px-3 py-1 bg-green-500 text-black rounded">
              Complete Quest
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}
