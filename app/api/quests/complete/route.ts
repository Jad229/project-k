import { getQuestById } from "@/lib/quests";
import OpenAI from "openai";

function parseAiVerdict(raw: string): { complete: boolean; reason: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { complete: false, reason: "Could not parse validation result" };
  }
  if (typeof parsed !== "object" || parsed === null) {
    return { complete: false, reason: "Invalid validation result" };
  }
  const o = parsed as Record<string, unknown>;
  const complete = o.complete === true;
  const reason =
    typeof o.reason === "string" && o.reason.trim() !== ""
      ? o.reason.trim()
      : complete
        ? ""
        : "Evidence was not sufficient";
  return { complete, reason };
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { valid: false, error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  if (typeof body !== "object" || body === null) {
    return Response.json(
      { valid: false, error: "Expected a JSON object" },
      { status: 400 }
    );
  }

  const record = body as Record<string, unknown>;
  const questId =
    typeof record.questId === "string" ? record.questId.trim() : "";
  const evidence =
    typeof record.evidence === "string" ? record.evidence.trim() : "";

  if (!questId) {
    return Response.json(
      { valid: false, error: "questId is required" },
      { status: 400 }
    );
  }

  if (!evidence) {
    return Response.json(
      { valid: false, error: "evidence is required" },
      { status: 400 }
    );
  }

  const quest = getQuestById(questId);
  if (!quest) {
    return Response.json(
      { valid: false, error: "Unknown quest" },
      { status: 400 }
    );
  }

  const apiKey = process.env.AI_KEY;
  if (!apiKey) {
    return Response.json(
      {
        valid: false,
        error:
          "OpenAI is not configured. Set OPENAI_API_KEY in your environment.",
      },
      { status: 503 }
    );
  }

  const model = process.env.AI_MODEL;
  const openai = new OpenAI({ apiKey });

  const system = `You are a Game Master validate whether a user has plausibly completed a quest based on their written evidence.
Be fair: accept honest, specific descriptions that match the quest. Reject empty claims, jokes, or evidence that clearly does not address the quest.
Respond with a single JSON object only, no markdown, with keys:
- "complete" (boolean): true only if the evidence is sufficient to consider the quest done.
- "reason" (string): one short sentence explaining your decision.`;

  const userPayload = `Quest title: ${quest.title}
Quest description: ${quest.description}
Difficulty: ${quest.difficulty}

User evidence:
${evidence}`;

  try {
    const completion = await openai.chat.completions.create({
      model: model,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: system },
        { role: "user", content: userPayload },
      ],
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      return Response.json(
        { valid: false, error: "No response from validation model" },
        { status: 502 }
      );
    }

    const { complete, reason } = parseAiVerdict(content);
    if (complete) {
      return Response.json({ valid: true });
    }
    return Response.json({ valid: false, error: reason });
  } catch(e) {
    return Response.json(
      { valid: false, error: "Quest validation request failed", message: e },
      { status: 502 }
    );
  }
}
