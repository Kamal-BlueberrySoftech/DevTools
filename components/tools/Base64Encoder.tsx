import React, { useState, useEffect } from 'react';

export const Base64Encoder: React.FC = () => {
    const [input, setInput] = useState('Hello, DevHub!');
    const [output, setOutput] = useState('');
    const [mode, setMode] = useState<'encode' | 'decode'>('encode');
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        try {
            if (input.trim() === '') {
                setOutput('');
                setError(null);
                return;
            }
            if (mode === 'encode') {
                // For unicode support
                setOutput(btoa(unescape(encodeURIComponent(input))));
            } else {
                // For unicode support
                setOutput(decodeURIComponent(escape(atob(input))));
            }
            setError(null);
        } catch (e) {
            setError('Invalid Base64 string for decoding.');
            setOutput('');
        }
    }, [input, mode]);

    const handleSwap = () => {
        setInput(output);
        setMode(prev => prev === 'encode' ? 'decode' : 'encode');
    };

    return (
        <div className="h-full flex flex-col">
            <h2 className="text-3xl font-bold mb-1 text-slate-900 dark:text-white">Base64 Encoder / Decoder</h2>
            <p className="text-slate-500 dark:text-slate-400 mb-6">Encode to or decode from Base64. Handles UTF-8 characters.</p>

            <div className="flex-1 grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-6 items-center">
                 <div className="flex flex-col h-full">
                    <label htmlFor="input-text" className="mb-2 font-semibold text-slate-700 dark:text-slate-300">
                        {mode === 'encode' ? 'Plain Text (UTF-8)' : 'Base64'}
                    </label>
                    <textarea
                        id="input-text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Enter text here..."
                        className="flex-1 p-4 font-mono text-sm bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-violet-500"
                    />
                </div>
                
                <div className="flex justify-center">
                    <button onClick={handleSwap} className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-transform lg:transform-none transform rotate-90">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                           <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
                        </svg>
                    </button>
                </div>

                <div className="flex flex-col h-full">
                     <label htmlFor="output-text" className="mb-2 font-semibold text-slate-700 dark:text-slate-300">
                        {mode === 'encode' ? 'Base64' : 'Plain Text (UTF-8)'}
                    </label>
                    <textarea
                        id="output-text"
                        value={output}
                        readOnly
                        placeholder="Output will appear here..."
                        className={`flex-1 p-4 font-mono text-sm bg-slate-100 dark:bg-slate-900 border rounded-md resize-none focus:outline-none ${error ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'}`}
                    />
                     {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
                </div>
            </div>
        </div>
    );
};
