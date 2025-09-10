import React, { useState, useEffect } from 'react';

export const JsonBeautifier: React.FC = () => {
    const [rawJson, setRawJson] = useState('{"name":"John Doe","age":30,"isStudent":false,"courses":[{"id":1,"name":"History"},{"id":2,"name":"Math"}]}');
    const [beautifiedJson, setBeautifiedJson] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [copySuccess, setCopySuccess] = useState(false);

    useEffect(() => {
        try {
            if (rawJson.trim() === '') {
                setBeautifiedJson('');
                setError(null);
                return;
            }
            const parsed = JSON.parse(rawJson);
            setBeautifiedJson(JSON.stringify(parsed, null, 2));
            setError(null);
        } catch (e: any) {
            setError('Invalid JSON: ' + e.message);
            setBeautifiedJson('');
        }
    }, [rawJson]);
    
    const handleCopy = () => {
        if (beautifiedJson) {
            navigator.clipboard.writeText(beautifiedJson);
            setCopySuccess(true);
            setTimeout(() => setCopySuccess(false), 2000);
        }
    };

    return (
        <div className="h-full flex flex-col">
            <h2 className="text-3xl font-bold mb-1 text-slate-900 dark:text-white">JSON Beautifier</h2>
            <p className="text-slate-500 dark:text-slate-400 mb-6">Paste your raw JSON below to format it.</p>
            
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="flex flex-col">
                    <label htmlFor="raw-json" className="mb-2 font-semibold text-slate-700 dark:text-slate-300">Raw JSON</label>
                    <textarea
                        id="raw-json"
                        value={rawJson}
                        onChange={(e) => setRawJson(e.target.value)}
                        placeholder="Paste JSON here..."
                        className={`flex-1 p-4 font-mono text-sm bg-white dark:bg-slate-800 border rounded-md resize-none focus:outline-none focus:ring-2 ${error ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 dark:border-slate-700 focus:ring-violet-500'}`}
                    />
                     {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
                </div>
                <div className="flex flex-col">
                    <div className="flex justify-between items-center mb-2">
                        <label htmlFor="beautified-json" className="font-semibold text-slate-700 dark:text-slate-300">Beautified JSON</label>
                         <button onClick={handleCopy} disabled={!beautifiedJson} className="text-sm font-semibold text-violet-600 hover:text-violet-700 disabled:text-slate-400 disabled:cursor-not-allowed">
                             {copySuccess ? 'Copied!' : 'Copy'}
                         </button>
                    </div>
                    <textarea
                        id="beautified-json"
                        value={beautifiedJson}
                        readOnly
                        placeholder="Formatted JSON will appear here..."
                        className="flex-1 p-4 font-mono text-sm bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md resize-none focus:outline-none"
                    />
                </div>
            </div>
        </div>
    );
};