import type { App } from "obsidian";
import { diagnostics } from "./diagnostics";
import type { AutoOrganizerSettings } from "./types";
import { getOpenRouterApiKey } from "./openrouter";
import { AiProvider, OPENROUTER_MODEL } from "./ai-provider";

export async function getAiConnection(_app: App, settings: AutoOrganizerSettings, _pluginDir?: string): Promise<{ apiKey: string; provider: AiProvider; model: string }> {
  const provider = "openrouter";
  diagnostics.event("ai.connection", { provider });
  return { provider, apiKey: await getOpenRouterApiKey(), model: settings.model || OPENROUTER_MODEL };
}
