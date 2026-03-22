"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type QuestCompletionModalProps = {
  questId: string | undefined;
};

export function QuestCompletionModal({ questId }: QuestCompletionModalProps) {
  const router = useRouter();
  const [evidence, setEvidence] = useState("");
  const [pending, setPending] = useState(false);

  async function handleCompleteQuest() {
    if (!questId || pending) return;
    setPending(true);
    try {
      const res = await fetch("/api/quests/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questId, evidence }),
      });
      const data: unknown = await res.json();
      const valid =
        typeof data === "object" &&
        data !== null &&
        "valid" in data &&
        (data as { valid: unknown }).valid === true;
      if (valid) router.push("/");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="modal-overlay fixed inset-0 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center">
      <div className="p-8 border w-xl shadow-lg rounded-md border ">
        <div className="text-center">
          <h3 className="text-2xl font-bold ">Turn in Quest?</h3>
          <div className="mt-2 px-7 py-3">
            <textarea
              rows={5}
              className="border-l-4 border-purple-300 w-xl text-2xl p-4 focus:outline-none"
              placeholder="Evidence of your trials!"
              value={evidence}
              onChange={(e) => setEvidence(e.target.value)}
            />
          </div>
          <div className="flex justify-center mt-4">
            <button
              type="button"
              disabled={!questId || pending}
              onClick={handleCompleteQuest}
              className="px-4 py-2 bg-blue-500 text-white text-base font-medium rounded-md shadow-sm hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-300 disabled:opacity-50"
            >
              Complete Quest!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
