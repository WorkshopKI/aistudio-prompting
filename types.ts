
import type React from 'react';

export interface Prompt {
  category: string;
  text: string;
  useWebSearch?: boolean;
}

export interface Module {
  id: Page;
  title: string;
  level: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  prompts: Prompt[];
}

export type Page = 'module-1' | 'module-2' | 'module-3' | 'module-4' | 'playground';
