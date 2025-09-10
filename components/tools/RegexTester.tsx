import React, { useState, useMemo } from 'react';

export const RegexTester: React.FC = () => {
    const [pattern, setPattern] = useState('\\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\\.[A-Z]{2,}\\b');
    const [flags, setFlags] = useState('gi');
    const [testString, setTestString] = useState('Contact us at support@example.com or for sales, try sales@example.co.uk. Invalid: test@.com');
    const [error, setError] = useState<string | null>(null);

    const highlightedText = useMemo(() => {
        if (!pattern) {
            return testString;
        }

        try {
            const regex = new RegExp(pattern, flags);
            setError(null);
            // Sanitize HTML to prevent XSS
            const sanitizedString = testString.replace(/</g, '&lt;').replace(/>/g, '&gt;');
            return sanitizedString.replace(regex, (match) => `<mark>${match}</mark>`);
        } catch (e: any) {
            setError(e.message);
            return testString.replace(/</g, '&lt;').replace(/>/g, '&gt;');
        }
    }, [pattern, flags, testString]);

    return (
        <div className="h-full flex flex-col">
            <h2 className="text-3xl font-bold mb-1 text-slate-900 dark:text-white">Regex Tester</h2>
            <p className="text-slate-500 dark:text-slate-400 mb-6">Test your regular expressions against a string.</p>

            <div className="flex flex-col gap-4 mb-4">
                <div className="flex items-center bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md focus-within:ring-2 focus-within:ring-violet-500">
                    <span className="px-3 text-slate-400">/</span>
                    <input
                        type="text"
                        value={pattern}
                        onChange={(e) => setPattern(e.target.value)}
                        placeholder="Enter your regex pattern"
                        className="flex-grow p-2 bg-transparent focus:outline-none font-mono text-sm"
                    />
                    <span className="px-3 text-slate-400">/</span>
                    <input
                        type="text"
                        value={flags}
                        onChange={(e) => setFlags(e.target.value)}
                        placeholder="flags"
                        className="w-16 p-2 bg-transparent focus:outline-none font-mono text-sm"
                    />
                </div>
                {error && <p className="text-red-500 text-xs mt-1 -translate-y-3 mx-2">{error}</p>}
            </div>

            <div className="flex-1 flex flex-col">
                <label htmlFor="test-string" className="mb-2 font-semibold text-slate-700 dark:text-slate-300">Test String</label>
                <div className="relative flex-1">
                    <textarea
                        id="test-string"
                        value={testString}
                        onChange={(e) => setTestString(e.target.value)}
                        placeholder="Enter string to test against..."
                        className="absolute inset-0 w-full h-full p-4 font-mono text-sm bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-violet-500 leading-relaxed caret-black dark:caret-white"
                        spellCheck="false"
                    />
                    <div
                         dangerouslySetInnerHTML={{ __html: highlightedText.replace(/\n/g, '<br/>') }}
                         className="absolute inset-0 w-full h-full p-4 font-mono text-sm rounded-md pointer-events-none text-transparent leading-relaxed [&>mark]:bg-violet-500/30 [&>mark]:text-transparent"
                         aria-hidden="true"
                    />
                </div>
            </div>
        </div>
    );
};
