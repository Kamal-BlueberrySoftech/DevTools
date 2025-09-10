import React from 'react';
import type { Tool } from '../types';

interface HeaderProps {
  onMenuClick: () => void;
  tool: Tool | null;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick, tool }) => {
  return (
    <header className="flex-shrink-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 h-16 sticky top-0 z-10">
      <button onClick={onMenuClick} className="lg:hidden p-2 -ml-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
        </svg>
      </button>
      <div className="flex items-center gap-3">
        {tool && <div className="text-violet-500">{tool.icon}</div>}
        <h1 className="text-lg font-semibold text-slate-800 dark:text-slate-100">{tool?.name || 'Tools Hub'}</h1>
      </div>
      <div className="w-8"></div>
    </header>
  );
};