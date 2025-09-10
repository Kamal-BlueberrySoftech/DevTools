import React, { useState, useEffect } from 'react';

declare global {
    interface Window {
        marked: any;
    }
}

export const MarkdownPreviewer: React.FC = () => {
    const [markdown, setMarkdown] = useState(`# Hello, world!\n\nThis is a **Markdown** previewer.\n\n*   List item 1\n*   List item 2\n\n\`\`\`javascript\nconsole.log('Hello from code block!');\n\`\`\``);
    const [html, setHtml] = useState('');

    useEffect(() => {
        if (window.marked) {
            setHtml(window.marked.parse(markdown));
        } else {
            console.warn("Marked.js library not found.");
            setHtml("<p>Markdown library is not loaded.</p>")
        }
    }, [markdown]);

    return (
        <div className="h-full flex flex-col">
            <h2 className="text-3xl font-bold mb-1 text-slate-900 dark:text-white">Markdown Previewer</h2>
            <p className="text-slate-500 dark:text-slate-400 mb-6">Write Markdown on the left and see the rendered HTML on the right.</p>

            <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="flex flex-col">
                    <label htmlFor="markdown-input" className="mb-2 font-semibold text-slate-700 dark:text-slate-300">Markdown</label>
                    <textarea
                        id="markdown-input"
                        value={markdown}
                        onChange={(e) => setMarkdown(e.target.value)}
                        className="flex-1 p-4 font-mono text-sm bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-violet-500"
                    />
                </div>
                <div className="flex flex-col">
                    <label className="mb-2 font-semibold text-slate-700 dark:text-slate-300">Preview</label>
                    <div
                        dangerouslySetInnerHTML={{ __html: html }}
                        className="prose prose-sm dark:prose-invert max-w-none flex-1 p-4 bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md overflow-y-auto"
                    ></div>
                </div>
            </div>
        </div>
    );
};