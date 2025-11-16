
import React from 'react';

interface HeaderProps {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  subtitle: string;
  description: string;
}

const Header: React.FC<HeaderProps> = ({ icon: Icon, title, subtitle, description }) => {
  return (
    <div className="mb-10">
      <div className="flex items-center mb-4">
        <div className="p-3 bg-slate-800 rounded-full mr-4">
            <Icon className="h-8 w-8 text-blue-400" />
        </div>
        <div>
            <span className="text-sm font-semibold text-blue-400 uppercase tracking-wider">{subtitle}</span>
            <h1 className="text-4xl font-bold text-white">{title}</h1>
        </div>
      </div>
      <p className="text-lg text-slate-400 max-w-4xl">{description}</p>
    </div>
  );
};

export default Header;
