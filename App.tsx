
import React, { useState, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import ModulePage from './pages/ModulePage';
import PlaygroundPage from './pages/PlaygroundPage';
import { courseModules } from './data/courseContent';
import type { Page, Prompt } from './types';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>('module-1');
  const [promptForPlayground, setPromptForPlayground] = useState<Prompt | null>(null);

  const handleTryPrompt = useCallback((prompt: Prompt) => {
    setPromptForPlayground(prompt);
    setActivePage('playground');
  }, []);

  const handleNavigate = useCallback((page: Page) => {
    setActivePage(page);
    if (page !== 'playground') {
        setPromptForPlayground(null);
    }
  }, []);

  const renderContent = () => {
    if (activePage === 'playground') {
      return <PlaygroundPage initialPrompt={promptForPlayground} onTryAnotherPrompt={handleTryPrompt} />;
    }
    const currentModule = courseModules.find(module => module.id === activePage);
    if (currentModule) {
      return <ModulePage module={currentModule} onTryPrompt={handleTryPrompt} />;
    }
    return <ModulePage module={courseModules[0]} onTryPrompt={handleTryPrompt} />;
  };

  return (
    <div className="flex h-screen bg-slate-900 text-slate-200 font-sans">
      <Sidebar activePage={activePage} onNavigate={handleNavigate} />
      <main className="flex-1 overflow-y-auto">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
