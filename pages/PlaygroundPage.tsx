
import React, { useState, useEffect, useCallback, useRef } from 'react';
import type { Prompt } from '../types';
import { generateContentWithGemini } from '../services/geminiService';
import { PlayIcon } from '../components/icons/PlayIcon';
import { courseModules } from '../data/courseContent';

// A simple markdown to HTML converter for demonstration
// In a real app, you would use a library like 'react-markdown'
const SimpleMarkdown: React.FC<{ content: string }> = ({ content }) => {
    const htmlContent = content
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/`([^`]+)`/g, '<code class="bg-slate-700 text-sm rounded px-1 py-0.5">$1</code>')
        .replace(/^- (.*$)/gm, '<li class="ml-4 list-disc">$1</li>')
        .replace(/^(#+) (.*$)/gm, (match, hashes, text) => `<h${hashes.length} class="mt-4 mb-2 font-bold">${text}</h${hashes.length}>`)
        .replace(/\n/g, '<br />');

    return <div dangerouslySetInnerHTML={{ __html: htmlContent }} />;
};


interface PlaygroundPageProps {
  initialPrompt: Prompt | null;
  onTryAnotherPrompt: (prompt: Prompt) => void;
}

const PlaygroundPage: React.FC<PlaygroundPageProps> = ({ initialPrompt, onTryAnotherPrompt }) => {
  const [prompt, setPrompt] = useState<Prompt>(initialPrompt || { category: 'Custom Prompt', text: '', useWebSearch: false });
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<{ text: string; sources: any[] } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (initialPrompt) {
      setPrompt(initialPrompt);
      setResponse(null);
      setError(null);
      // Automatically run on initial navigation
      if(isInitialMount.current){
        isInitialMount.current = false;
        handleGenerate(initialPrompt);
      }
    }
  }, [initialPrompt]);

  const handleGenerate = useCallback(async (currentPrompt: Prompt) => {
    if (!currentPrompt.text.trim()) {
      setError('Prompt darf nicht leer sein.');
      return;
    }
    setIsLoading(true);
    setResponse(null);
    setError(null);
    try {
      const result = await generateContentWithGemini(currentPrompt.text, !!currentPrompt.useWebSearch);
      setResponse(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ein unbekannter Fehler ist aufgetreten.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const examplePrompts = courseModules.flatMap(m => m.prompts).slice(0, 5);

  return (
    <div className="p-8 md:p-12 h-full flex flex-col">
      <div className="mb-6">
        <h1 className="text-4xl font-bold text-white mb-2 flex items-center">
            <PlayIcon className="h-8 w-8 mr-3 text-blue-400" />
            Prompt Playground
        </h1>
        <p className="text-lg text-slate-400">Experimentiere live mit der Gemini API. Passe Prompts an oder schreibe deine eigenen.</p>
      </div>
      
      <div className="bg-slate-800 border border-slate-700 rounded-lg p-4 mb-6">
        <textarea
          value={prompt.text}
          onChange={(e) => setPrompt({ ...prompt, text: e.target.value })}
          placeholder="Schreibe hier deinen Prompt..."
          className="w-full h-28 bg-slate-900 text-slate-200 p-3 rounded-md border border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />
        <div className="mt-3 flex justify-between items-center">
            <label className="flex items-center space-x-2 text-sm text-slate-400">
                <input
                    type="checkbox"
                    checked={!!prompt.useWebSearch}
                    onChange={(e) => setPrompt({...prompt, useWebSearch: e.target.checked})}
                    className="form-checkbox h-4 w-4 rounded bg-slate-700 border-slate-500 text-blue-600 focus:ring-blue-500"
                />
                <span>Websuche verwenden</span>
            </label>
            <button
                onClick={() => handleGenerate(prompt)}
                disabled={isLoading}
                className="bg-blue-600 text-white font-semibold py-2 px-6 rounded-md hover:bg-blue-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors duration-200 flex items-center"
            >
                {isLoading ? (
                <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Generiere...
                </>
                ) : 'Generieren'}
            </button>
        </div>
      </div>
      
      <div className="flex-1 bg-slate-950/50 border border-slate-700 rounded-lg p-6 overflow-y-auto">
        {isLoading && <p className="text-slate-400">Antwort wird generiert...</p>}
        {error && <div className="text-red-400 bg-red-900/50 border border-red-700 p-4 rounded-md">{error}</div>}
        {response ? (
          <div className="prose prose-invert prose-p:text-slate-300 prose-headings:text-white prose-strong:text-white">
            <SimpleMarkdown content={response.text} />
            {response.sources && response.sources.length > 0 && (
              <div className="mt-8 pt-4 border-t border-slate-700">
                <h4 className="font-semibold text-slate-300 mb-2">Quellen (via Websuche):</h4>
                <ul className="list-none p-0">
                  {response.sources.map((source, index) => (
                    source.web && <li key={index} className="mb-1">
                      <a href={source.web.uri} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline text-sm break-all">
                        {source.web.title || source.web.uri}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ) : (
          !isLoading && (
            <div className="text-center text-slate-500">
                <p className="mb-4">Die Antwort der KI wird hier angezeigt.</p>
                <p className="text-sm mb-4">Noch keine Idee? Probiere einen dieser Prompts:</p>
                <div className="flex flex-wrap justify-center gap-2">
                    {examplePrompts.map((p, i) => (
                        <button key={i} onClick={() => onTryAnotherPrompt(p)} className="bg-slate-700 hover:bg-slate-600 text-slate-300 text-xs px-3 py-1 rounded-full transition-colors">
                            {p.category}
                        </button>
                    ))}
                </div>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default PlaygroundPage;
