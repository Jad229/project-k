import { Quest } from "@/types/quest";
import Link from "next/link";

type SearchParamProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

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

export default async function Home({ searchParams }: SearchParamProps) {
  const params = await searchParams;
  const showValue = params.show;
  const show =
    showValue === "true" ||
    (Array.isArray(showValue) && showValue.includes("true"));

  return (
    <>
      <main className="p-6 space-y-4">
        <h1 className="text-7xl font-bold">PROJECT K // INITIATING...</h1>
        <textarea rows={5} className="border-l-4 border-purple-300 w-xl text-2xl p-4 focus:outline-none" placeholder="What are you trying to achieve?">
        </textarea>
        <div className="space-y-3">
          {quests.map((quest) => (
            <div
              key={quest.id}
              className="border-l-4 border-blue-300 p-4 shadow-sm"
            >
              <h2 className="text-3xl font-semibold">{quest.title}</h2>
              <p className="text-sm text-gray-600">
                {quest.description}
              </p>

              <div className="flex justify-between mt-2 text-sm">
                <span>Difficulty: {quest.difficulty}</span>
                <span className="text-blue-400">+{quest.xp} xp</span>
              </div>

              <Link href="/?show=true" className="mt-3 px-3 py-1 bg-green-500 text-black rounded">
                Complete Quest
              </Link>
            </div>
          ))}
        </div>
      </main>

      {show && (
        <div className="modal-overlay fixed inset-0 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center">
          <div className="p-8 border w-xl shadow-lg rounded-md border ">
            <div className="text-center">
              <h3 className="text-2xl font-bold ">Turn in Quest?</h3>
              <div className="mt-2 px-7 py-3">
                <textarea rows={5} className="border-l-4 border-purple-300 w-xl text-2xl p-4 focus:outline-none" placeholder="What are you trying to achieve?">
                </textarea>
              </div>
              <div className="flex justify-center mt-4">

                {/* Navigates back to the base URL - closing the modal */}
                <Link
                  href="/"
                  className="px-4 py-2 bg-blue-500 text-white text-base font-medium rounded-md shadow-sm hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-300"
                >
                  Complete Quest!
                </Link>

              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
