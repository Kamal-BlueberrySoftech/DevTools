import React from 'react';
import { Tool, ToolCategory } from './types';

// Icons for tools
const ColorPaletteIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.998 15.998 0 011.62-3.388m11.252 8.25a15.998 15.998 0 006.498-9.315c-.305-.014-.61-.022-.919-.022-5.185 0-9.844 2.133-13.2 5.625m13.2 3.69c.014.305.022.61.022.919a15.998 15.998 0 01-9.315 6.498m-3.69-13.2a15.998 15.998 0 015.625-13.2c-.305.014-.61.022-.919-.022-5.185 0-9.844 2.133-13.2 5.625m-3.69 13.2c-.014-.305-.022-.61-.022-.919a15.998 15.998 0 019.315-6.498m3.69 13.2a15.998 15.998 0 00-5.625 13.2c.305-.014.61-.022.919-.022 5.185 0 9.844-2.133 13.2-5.625" /></svg>;
const JsonIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M14.25 9.75L16.5 12l-2.25 2.25m-4.5 0L7.5 12l2.25-2.25M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z" /></svg>;
const MarkdownIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zm0 0c0 1.657 1.007 3 2.25 3S21 13.657 21 12a9 9 0 10-2.636 6.364M16.5 12V8.25" /></svg>;
const GradientIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M12.75 8.25v7.5m6-7.5v7.5m-3-7.5v7.5m-9-7.5v7.5M3.75 8.25v7.5m3-7.5v7.5m3-7.5v7.5m3-7.5v7.5M3 12h18M3 12a9 9 0 1118 0 9 9 0 01-18 0z" /></svg>;
const FontIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM10.5 8.25h3l-3 9h3" /></svg>;
const RegexIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" /></svg>;
const Base64Icon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 7.5V6.108c0-1.135.845-2.098 1.976-2.192.373-.03.748-.057 1.123-.08M15.75 18H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08M15.75 18.75v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5A3.375 3.375 0 006.375 7.5H5.25" /></svg>;

export const TOOLS: Record<ToolCategory, Tool[]> = {
    [ToolCategory.WEB]: [
        { id: 'color-palette', name: 'Color Palette Generator', description: 'Generate color palettes from a text prompt.', category: ToolCategory.WEB, icon: <ColorPaletteIcon /> },
        { id: 'gradient-creator', name: 'Gradient Creator', description: 'Create and customize CSS gradients.', category: ToolCategory.WEB, icon: <GradientIcon /> },
        { id: 'font-pairing', name: 'Font Pairing Tool', description: 'Find great font pairings for your projects.', category: ToolCategory.WEB, icon: <FontIcon /> },
    ],
    [ToolCategory.DEV]: [
        { id: 'json-beautifier', name: 'JSON Beautifier', description: 'Format and beautify JSON data.', category: ToolCategory.DEV, icon: <JsonIcon /> },
        { id: 'markdown-previewer', name: 'Markdown Previewer', description: 'Preview Markdown text as HTML.', category: ToolCategory.DEV, icon: <MarkdownIcon /> },
        { id: 'regex-tester', name: 'Regex Tester', description: 'Test and debug regular expressions.', category: ToolCategory.DEV, icon: <RegexIcon /> },
        { id: 'base64-encoder', name: 'Base64 Encoder/Decoder', description: 'Encode and decode Base64 strings.', category: ToolCategory.DEV, icon: <Base64Icon /> },
    ],
};

export const Logo: React.FC = () => (
    <div className="flex items-center gap-2">
        <svg className="w-8 h-8 text-violet-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
        </svg>
        <span className="text-xl font-bold text-slate-800 dark:text-slate-100">DevHub</span>
    </div>
);
