import React, { useState } from 'react';
import { generateColorPalette } from '../../services/geminiService';

const ColorBox: React.FC<{ color: string }> = ({ color }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(color);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div
            className="relative h-48 rounded-lg flex items-end justify-center text-white font-mono text-sm cursor-pointer group shadow-inner inset-0"
            style={{ backgroundColor: color }}
            onClick={handleCopy}
            title={`Copy ${color}`}
        >
            <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity rounded-lg"></div>
            <div className="relative p-2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/30 rounded-md mb-2">
                {copied ? 'Copied!' : color}
            </div>
        </div>
    );
};

export const ColorPaletteGenerator: React.FC = () => {
    const [prompt, setPrompt] = useState('Vibrant cyberpunk city');
    const [palette, setPalette] = useState<string[]>(['#7c3aed', '#a78bfa', '#ec4899', '#f97316', '#10b981']);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!prompt.trim() || isLoading) return;

        setIsLoading(true);
        setError('');
        setPalette([]);

        try {
            const newPalette = await generateColorPalette(prompt);
            if (newPalette.length > 0) {
                setPalette(newPalette);
            } else {
                setError('Could not generate palette. Please try a different prompt.');
                setPalette(['#cccccc', '#cccccc', '#cccccc', '#cccccc', '#cccccc']);
            }
        } catch (err) {
            setError('An unexpected error occurred.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold mb-1 text-slate-900 dark:text-white">Color Palette Generator</h2>
            <p className="text-slate-500 dark:text-slate-400 mb-6">Describe a theme or mood, and AI will generate a color palette for you.</p>
            
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 mb-8">
                <input
                    type="text"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g., 'calm forest sunset'"
                    className="flex-grow px-4 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
                <button
                    type="submit"
                    disabled={isLoading}
                    className="px-6 py-2 bg-violet-600 text-white font-semibold rounded-md hover:bg-violet-700 disabled:bg-violet-400 disabled:cursor-not-allowed transition-colors shadow-sm"
                >
                    {isLoading ? 'Generating...' : 'Generate'}
                </button>
            </form>

            {error && <p className="text-red-500 text-center mb-4">{error}</p>}
            
            {isLoading && (
                 <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    {[...Array(5)].map((_, i) => (
                        <div key={i} className="h-48 bg-slate-200 dark:bg-slate-800 rounded-lg animate-pulse"></div>
                    ))}
                </div>
            )}
            
            {!isLoading && palette.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    {palette.map((color, index) => (
                        <ColorBox key={`${color}-${index}`} color={color} />
                    ))}
                </div>
            )}
        </div>
    );
};