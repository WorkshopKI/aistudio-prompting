
import React from 'react';
import { courseModules } from '../data/courseContent';
import type { Page } from '../types';
import { PlayIcon } from './icons/PlayIcon';
import { SparklesIcon } from './icons/SparklesIcon';

interface SidebarProps {
  activePage: Page;
  onNavigate: (page: Page) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activePage, onNavigate }) => {
  const navItemClasses = (page: Page) =>
    `flex items-center px-4 py-3 text-sm font-medium rounded-lg cursor-pointer transition-colors duration-200 ${
      activePage === page
        ? 'bg-blue-900 text-white'
        : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
    }`;

  return (
    <aside className="w-64 bg-slate-950 p-4 border-r border-slate-800 flex flex-col">
      <div className="flex items-center mb-8">
        <SparklesIcon className="h-8 w-8 text-blue-500 mr-3" />
        <h1 className="text-xl font-bold text-white">Prompt-Guide</h1>
      </div>
      <nav className="flex-1 space-y-2">
        {courseModules.map(module => (
          <a key={module.id} className={navItemClasses(module.id)} onClick={() => onNavigate(module.id)}>
            <module.icon className="h-5 w-5 mr-3" />
            <span>{module.title}</span>
          </a>
        ))}
        <div className="pt-4 mt-4 border-t border-slate-800">
             <a className={navItemClasses('playground')} onClick={() => onNavigate('playground')}>
                <PlayIcon className="h-5 w-5 mr-3" />
                <span>Playground</span>
            </a>
        </div>
      </nav>
      <div className="mt-auto text-center text-xs text-slate-500">
        <p>&copy; 2024 KI Kurs</p>
      </div>
    </aside>
  );
};

export default Sidebar;
