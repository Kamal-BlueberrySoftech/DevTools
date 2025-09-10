import React, { useState } from 'react';
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

interface FontPairing {
    heading: string;
    body: string;
    description: string;
}

export const FontPairingTool: React.FC = () => {
    const [topic, setTopic] = useState('modern tech startup');
    const [pairings, setPairings] = useState<FontPairing[] | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!topic.trim() || isLoading) return;

        setIsLoading(true);
        setError('');
        setPairings(null);

        try {
            const prompt = `
                Suggest 3 font pairings (one for headings, one for body text) suitable for a website about "${topic}". 
                For each pairing, provide a brief description of the mood it creates.
                Use Google Fonts. Return a JSON object.
            `;
            
            const response = await ai.models.generateContent({
                model: "gemini-2.5-flash",
                contents: prompt,
                config: {
                    responseMimeType: "application/json",
                    responseSchema: {
                        type: Type.OBJECT,
                        properties: {
                            pairings: {
                                type: Type.ARRAY,
                                items: {
                                    type: Type.OBJECT,
                                    properties: {
                                        heading: { type: Type.STRING },
                                        body: { type: Type.STRING },
                                        description: { type: Type.STRING }
                                    },
                                    required: ['heading', 'body', 'description']
                                }
                            }
                        },
                        required: ['pairings']
                    }
                }
            });

            const jsonResponse = JSON.parse(response.text);
            if (jsonResponse.pairings) {
                setPairings(jsonResponse.pairings);
            } else {
                 setError('Could not generate font pairings. Please try again.');
            }
        } catch (err) {
            setError('An unexpected error occurred.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };
    
    // Add dynamic link tags for fonts to the head
    React.useEffect(() => {
        if (!pairings) return;

        const fontFamilies = pairings.flatMap(p => [p.heading, p.body]);
        const uniqueFonts = [...new Set(fontFamilies)];

        const fontLinks = uniqueFonts.map(font => {
            const link = document.createElement('link');
            const fontUrl = `https://fonts.googleapis.com/css2?family=${font.replace(/ /g, '+')}:wght@400;700&display=swap`;
            link.href = fontUrl;
            link.rel = 'stylesheet';
            link.id = `font-link-${font.replace(/ /g, '-')}`;
            return link;
        });
        
        const existingLinks = document.querySelectorAll('link[id^="font-link-"]');
        existingLinks.forEach(link => link.remove());

        document.head.append(...fontLinks);

        return () => {
            fontLinks.forEach(link => {
                const el = document.getElementById(link.id);
                if (el) document.head.removeChild(el);
            });
        };
    }, [pairings]);

    return (
        <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold mb-1 text-slate-900 dark:text-white">Font Pairing Tool</h2>
            <p className="text-slate-500 dark:text-slate-400 mb-6">Describe your project's theme to get AI-powered font pairing suggestions.</p>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 mb-8">
                <input
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="e.g., 'elegant wedding invitations'"
                    className="flex-grow px-4 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
                <button
                    type="submit"
                    disabled={isLoading}
                    className="px-6 py-2 bg-violet-600 text-white font-semibold rounded-md hover:bg-violet-700 disabled:bg-violet-400 disabled:cursor-not-allowed transition-colors shadow-sm"
                >
                    {isLoading ? 'Finding Fonts...' : 'Generate Pairings'}
                </button>
            </form>
            
            {error && <p className="text-red-500 text-center mb-4">{error}</p>}
            
            {isLoading && (
                <div className="space-y-6">
                    {[...Array(3)].map((_, i) => (
                        <div key={i} className="bg-slate-100 dark:bg-slate-800/50 p-6 rounded-lg animate-pulse">
                            <div className="h-8 w-1/3 bg-slate-200 dark:bg-slate-700 rounded mb-4"></div>
                            <div className="h-5 w-2/3 bg-slate-200 dark:bg-slate-700 rounded mb-6"></div>
                            <div className="h-4 w-full bg-slate-200 dark:bg-slate-700 rounded"></div>
                            <div className="h-4 w-5/6 bg-slate-200 dark:bg-slate-700 rounded mt-2"></div>
                        </div>
                    ))}
                </div>
            )}
            
            {pairings && (
                <div className="space-y-6">
                    {pairings.map((pairing, index) => (
                        <div key={index} className="bg-white dark:bg-slate-800/50 p-6 rounded-lg border border-slate-200 dark:border-slate-800">
                             <h3 className="text-4xl font-bold" style={{ fontFamily: `'${pairing.heading}', sans-serif` }}>{pairing.heading}</h3>
                             <p className="text-lg mt-2" style={{ fontFamily: `'${pairing.body}', sans-serif` }}>{pairing.body}</p>
                             <p className="text-slate-500 dark:text-slate-400 mt-4 text-sm">{pairing.description}</p>
                             <p className="mt-4 text-sm" style={{ fontFamily: `'${pairing.body}', sans-serif` }}>
                                The quick brown fox jumps over the lazy dog.
                             </p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
