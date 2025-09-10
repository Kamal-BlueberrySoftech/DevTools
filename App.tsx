import React, { useState, useMemo } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Welcome } from './components/Welcome';
import { AiAssistant } from './components/AiAssistant';
import { TOOLS } from './constants';
import type { Tool } from './types';

// Import all tool components
import { ColorPaletteGenerator } from './components/tools/ColorPaletteGenerator';
import { JsonBeautifier } from './components/tools/JsonBeautifier';
import { MarkdownPreviewer } from './components/tools/MarkdownPreviewer';
import { GradientCreator } from './components/tools/GradientCreator';
import { FontPairingTool } from './components/tools/FontPairingTool';
import { RegexTester } from './components/tools/RegexTester';
import { Base64Encoder } from './components/tools/Base64Encoder';

const toolComponentMap: { [key: string]: React.FC } = {
  'color-palette': ColorPaletteGenerator,
  'json-beautifier': JsonBeautifier,
  'markdown-previewer': MarkdownPreviewer,
  'gradient-creator': GradientCreator,
  'font-pairing': FontPairingTool,
  'regex-tester': RegexTester,
  'base64-encoder': Base64Encoder,
};

const App: React.FC = () => {
  const [selectedToolId, setSelectedToolId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const allTools = useMemo(() => Object.values(TOOLS).flat(), []);
  
  const selectedTool: Tool | null = useMemo(() => {
    return allTools.find(t => t.id === selectedToolId) || null;
  }, [selectedToolId, allTools]);

  const handleSelectTool = (id: string) => {
    setSelectedToolId(id);
    setIsSidebarOpen(false); // Close mobile sidebar on selection
  };
  
  const CurrentToolComponent = selectedToolId ? toolComponentMap[selectedToolId] : null;

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-50">
      <Sidebar
        selectedToolId={selectedToolId}
        onSelectTool={handleSelectTool}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

      <div className="flex flex-col flex-1 w-full overflow-hidden">
        <Header onMenuClick={() => setIsSidebarOpen(true)} tool={selectedTool} />
        
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {CurrentToolComponent ? <CurrentToolComponent /> : <Welcome />}
        </main>
      </div>

      <AiAssistant tool={selectedTool} />
    </div>
  );
};

export default App;
