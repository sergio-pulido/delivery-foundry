import { getAiProviderInfo } from "@/modules/ai/repository/ai.repository";

export function getAiInfo() {
  return getAiProviderInfo();
}

export function createAnalysisPreview(input: {
  entityId?: string;
  kind?: string;
}) {
  return {
    mode: "{{aiMode}}",
    entityId: input.entityId ?? "placeholder-entity",
    kind: input.kind ?? "generic",
    status: "preview",
    note: "Scaffolded AI assist placeholder. Replace with real provider integration later.",
  };
}
