import type { RequestUrlParam } from "obsidian";

export type AiProvider = "openrouter";
export const OPENROUTER_MODEL = "~openai/gpt-luna-latest";

export function providerName(_provider: AiProvider): string { return "OpenRouter"; }

export function aiRequest(_provider: AiProvider, apiKey: string, endpoint: "chat/completions" | "embeddings", body: Record<string, unknown>): RequestUrlParam {
  return {
    url: `https://openrouter.ai/api/v1/${endpoint}`,
    method: "POST", throw: false,
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json", "X-Title": "Hudson Auto Organizer AI" },
    body: JSON.stringify(endpoint === "chat/completions" ? { ...body, model: OPENROUTER_MODEL } : body)
  };
}
