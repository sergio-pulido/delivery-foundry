export type AiProviderInfo = {
  mode: string;
  provider: string;
  capabilities: string[];
};

export function getAiProviderInfo(): AiProviderInfo {
  return {
    mode: "{{aiMode}}",
    provider: "scaffold-placeholder",
    capabilities: ["classification-placeholder", "analysis-boundary"],
  };
}
