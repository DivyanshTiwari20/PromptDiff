
export interface PromptVersion {
  id: string;
  versionNumber: number;
  content: string;
  createdAt: number;
  message: string;
}

export interface Prompt {
  id: string;
  name: string;
  activeVersionId: string;
  versions: PromptVersion[];
}

export interface ComparisonResults {
  outputA: string;
  tokensA: number;
  outputB: string;
  tokensB: number;
  loading: boolean;
  error?: string;
}

export type ViewState = 'editor' | 'diff' | 'test';
