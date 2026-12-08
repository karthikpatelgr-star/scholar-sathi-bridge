import { streamResponse, GatewayError } from "@lovable.dev/ai-gateway";
import { SCHEMES, type Scheme } from "./schemes";

type Content =
  | { type: "input_text"; text: string }
  | { type: "input_image"; image_url: string; detail: "auto" };

export async function runModel(
  instructions: string,
  content: Content[],
  schema?: { name: string; schema: Record<string, unknown> },
): Promise<string> {
  try {
    const stream = await streamResponse({
      model: "openai/gpt-6-astra",
      instructions,
      input: [{ role: "user", content }],
      ...(schema ? { text: { format: { type: "json_schema", name: schema.name, schema: schema.schema, strict: true } } } : {}),
    });
    let out = "";
    for await (const ev of stream) {
      if (ev.type === "response.output_text.delta") out += ev.delta;
    }
    return out;
  } catch (e) {
    if (e instanceof GatewayError) {
      console.error("AI gateway error", e.code, e.httpStatus, e.ids);
      if (e.httpStatus === 402) throw new Error("AI credits are exhausted. Please try again later.");
      if (e.httpStatus === 429) throw new Error("Too many requests right now. Please wait a moment.");
    }
    throw new Error("The assistant could not respond. Please try again.");
  }
}

// Lightweight lexical retrieval over the official scheme corpus.
export function retrieve(query: string, k = 4): Scheme[] {
  const terms = query.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((t) => t.length > 2);
  const scored = SCHEMES.map((s) => {
    const text = [s.name, s.provider, s.summary, s.benefit, ...s.eligibility, ...s.documents, s.type].join(" ").toLowerCase();
    const score = terms.reduce((acc, t) => acc + (text.includes(t) ? 1 : 0), 0);
    return { s, score };
  }).sort((a, b) => b.score - a.score);
  const top = scored.filter((x) => x.score > 0).slice(0, k).map((x) => x.s);
  return top.length ? top : SCHEMES.slice(0, k);
}

export function sourceBlock(list: Scheme[]): string {
  return list
    .map((s, i) => `[${i + 1}] ${s.name} — ${s.provider}\nBenefit: ${s.benefit}\nSummary: ${s.summary}\nEligibility: ${s.eligibility.join("; ")}\nDocuments: ${s.documents.join("; ")}\nLast date 2026-27: ${s.deadline ?? "see portal"} (${s.deadlineNote})\nApply at: ${s.applyUrl}\nOfficial source: ${s.sourceName} (${s.sourceUrl})`)
    .join("\n\n");
}
