export type Blueprint = {
  version: number;
  type: string;
  kind: string;
  audience?: string;
  runtime?: string;
  framework?: string;
  package_manager?: string;
  database?: string;
  required_kits: string[];
  default_overlays?: string[];
  optional_kits?: string[];
  defaults?: Record<string, unknown>;
  verification?: {
    required?: string[];
  };
};

export type Overlay = {
  id: string;
  kind: string;
  applies_to?: string[];
  effects?: string[];
};

export type ResolvedKit = {
  id: string;
  rootDir: string;
  manifestPath: string;
  filesDir: string;
};

export type ScaffoldInput = {
  type: string;
  name: string;
  targetPath?: string;
  packageScope?: string;
  appTitle?: string;
  appDescription?: string;
  defaultLocale?: string;
  packageManager?: string;
  defaultPortWeb?: string;
  defaultPortApi?: string;
  extraKits?: string[];
};

export type FileRecord = {
  sourcePath: string;
  relativePath: string;
  content: string;
};
