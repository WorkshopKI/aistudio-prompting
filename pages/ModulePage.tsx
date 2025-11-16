
import React from 'react';
import type { Module, Prompt } from '../types';
import Header from '../components/Header';
import PromptCard from '../components/PromptCard';

interface ModulePageProps {
  module: Module;
  onTryPrompt: (prompt: Prompt) => void;
}

const ModulePage: React.FC<ModulePageProps> = ({ module, onTryPrompt }) => {
  return (
    <div className="p-8 md:p-12">
      <Header 
        icon={module.icon}
        title={module.title}
        subtitle={module.level}
        description={module.description}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {module.prompts.map((prompt, index) => (
          <PromptCard key={index} prompt={prompt} onTryPrompt={onTryPrompt} />
        ))}
      </div>
    </div>
  );
};

export default ModulePage;
