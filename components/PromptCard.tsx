
import React from 'react';
import type { Prompt } from '../types';

interface PromptCardProps {
  prompt: Prompt;
  onTryPrompt: (prompt: Prompt) => void;
}

const PromptCard: React.FC<PromptCardProps> = ({ prompt, onTryPrompt }) => {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 flex flex-col h-full shadow-lg hover:shadow-blue-500/10 hover:border-blue-700 transition-all duration-300">
      <div className="flex-grow">
        <h3 className="font-semibold text-blue-400 mb-2">{prompt.category}</h3>
        <p className="text-slate-300">{prompt.text}</p>
      </div>
      <div className="mt-6 text-right">
        <button
          onClick={() => onTryPrompt(prompt)}
          className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-500 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75"
        >
          Ausprobieren
        </button>
      </div>
    </div>
  );
};

export default PromptCard;
