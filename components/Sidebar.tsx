import React from 'react';
import { TOOLS } from '../constants';
import type { Tool } from '../types';
import { ToolCategory } from '../types';
import { Logo } from '../constants';

interface SidebarProps {
  selectedToolId: string | null;
  onSelectTool: (id: string) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const SidebarContent: React.FC<Omit<SidebarProps, 'isOpen' | 'setIsOpen'>> = ({ selectedToolId, onSelectTool }) => (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-start h-20 px-6 border-b border-slate-200 dark:border-slate-800 flex-shrink-0">
            <Logo />
        </div>
        <nav className="flex-1 overflow-y-auto p-4 space-y-6">
            {Object.keys(TOOLS).map((category) => (
                <div key={category}>
                    <h2 className="px-3 mb-2 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        {category}
                    </h2>
                    <div className="space-y-1">
                        {TOOLS[category as ToolCategory].map((tool: Tool) => (
                            <a
                                key={tool.id}
                                href="#"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onSelectTool(tool.id);
                                }}
                                className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                    selectedToolId === tool.id
                                        ? 'bg-violet-500/10 text-violet-600 dark:text-violet-400'
                                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-50'
                                }`}
                            >
                                <span className={selectedToolId === tool.id ? 'text-violet-500' : 'text-slate-400'}>{tool.icon}</span>
                                <span>{tool.name}</span>
                            </a>
                        ))}
                    </div>
                </div>
            ))}
        </nav>
    </div>
);

export const Sidebar: React.FC<SidebarProps> = ({ selectedToolId, onSelectTool, isOpen, setIsOpen }) => {
  return (
    <>
      <div className="hidden lg:block lg:w-72 lg:flex-shrink-0">
        <SidebarContent selectedToolId={selectedToolId} onSelectTool={onSelectTool} />
      </div>
      
      {/* Mobile Sidebar */}
      <div className={`fixed inset-0 z-40 lg:hidden transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
          {/* Overlay */}
          <div 
              className="absolute inset-0 bg-black/60"
              onClick={() => setIsOpen(false)}
          ></div>
          
          {/* Drawer */}
          <div className={`relative flex w-72 h-full transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
              <SidebarContent selectedToolId={selectedToolId} onSelectTool={onSelectTool} />
          </div>
      </div>
    </>
  );
};