import React, { useState, useEffect, useRef } from 'react';
import type { Tool, ChatMessage } from '../types';
import { getChatStream, resetChat } from '../services/geminiService';

interface AiAssistantProps {
  tool: Tool | null;
}

const ChatBubble: React.FC<{ message: ChatMessage }> = ({ message }) => {
    const isModel = message.role === 'model';
    return (
        <div className={`flex items-start gap-2.5 ${isModel ? 'justify-start' : 'justify-end'} mb-4`}>
             {isModel && <div className="w-8 h-8 rounded-full bg-violet-100 dark:bg-violet-900/50 flex items-center justify-center flex-shrink-0 text-violet-500">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path d="M10 3a.75.75 0 01.75.75v.518a3.75 3.75 0 013.483 3.483V8.25c0 .414.336.75.75.75h.518a3.75 3.75 0 013.483 3.483v.696A3.75 3.75 0 0118.25 17h-.518a.75.75 0 01-.75.75h-1.5a.75.75 0 010-1.5h.768a2.25 2.25 0 002.24-2.022v-.696a2.25 2.25 0 00-2.24-2.24h-.518a.75.75 0 01-.75-.75v-.518a2.25 2.25 0 00-2.24-2.24h-.696a2.25 2.25 0 00-2.022 2.24v.768a.75.75 0 01-1.5 0v-1.5A.75.75 0 0110 3zM3.002 4.022A2.25 2.25 0 00.762 6.262v.696a2.25 2.25 0 002.24 2.24h.518a.75.75 0 01.75.75v.518a2.25 2.25 0 002.24 2.24h.696a2.25 2.25 0 002.24-2.24v-.768a.75.75 0 011.5 0v1.5a.75.75 0 01-.75.75h-.518a3.75 3.75 0 01-3.483 3.483v.518a.75.75 0 01-.75.75h-1.5a.75.75 0 010-1.5h.768a2.25 2.25 0 002.24-2.022v-.696a2.25 2.25 0 00-2.24-2.24h-.518a.75.75 0 01-.75-.75v-.518a2.25 2.25 0 00-2.24-2.24h-.696A2.25 2.25 0 003.002 4.022z" /></svg>
             </div>}
            <div className={`rounded-lg px-4 py-2 max-w-sm ${isModel ? 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-tl-none' : 'bg-violet-600 text-white rounded-br-none'}`}>
                <p className="text-sm prose dark:prose-invert" dangerouslySetInnerHTML={{__html: message.text.replace(/\n/g, '<br />')}}></p>
            </div>
        </div>
    );
};


export const AiAssistant: React.FC<AiAssistantProps> = ({ tool }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const prevToolId = useRef<string | null | undefined>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(scrollToBottom, [messages]);
    
    useEffect(() => {
        if (tool?.id !== prevToolId.current) {
            resetChat();
            const welcomeText = tool 
                ? `Hello! How can I help you with the ${tool.name} tool today?`
                : `Hello! I'm the DevHub AI assistant. What can I help you with?`;
            setMessages([{id: 'initial', role: 'model', text: welcomeText}]);
        } else if (messages.length === 0) {
            setMessages([{id: 'initial', role: 'model', text: `Hello! I'm the DevHub AI assistant. What can I help you with?`}]);
        }
        prevToolId.current = tool?.id;
    }, [tool, messages.length]);

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const newUserMessage: ChatMessage = { id: Date.now().toString(), role: 'user', text: input };
        setMessages(prev => [...prev, newUserMessage]);
        setInput('');
        setIsLoading(true);

        const modelResponseId = (Date.now() + 1).toString();
        setMessages(prev => [...prev, { id: modelResponseId, role: 'model', text: '...' }]);

        try {
            const context = tool
                ? `The user is currently using the '${tool.name}' tool, which is for '${tool.description}'. Answer their questions in this context. Use markdown for formatting code blocks or lists.`
                : 'You are a helpful AI assistant for a developer tools website. Use markdown for formatting code blocks or lists.';

            const chat = getChatStream(context);
            const stream = await chat.sendMessageStream({ message: input });

            let fullResponse = '';
            for await (const chunk of stream) {
                fullResponse += chunk.text;
                setMessages(prev => prev.map(msg => 
                    msg.id === modelResponseId ? { ...msg, text: fullResponse + '...' } : msg
                ));
            }
             setMessages(prev => prev.map(msg => 
                    msg.id === modelResponseId ? { ...msg, text: fullResponse } : msg
            ));

        } catch (error) {
            console.error('Error with Gemini API:', error);
            setMessages(prev => prev.map(msg => 
                msg.id === modelResponseId ? { ...msg, text: 'Sorry, I encountered an error.' } : msg
            ));
        } finally {
            setIsLoading(false);
        }
    };
    
    return (
        <div className="fixed bottom-5 right-5 z-50">
            {isOpen ? (
                <div className="w-96 h-[32rem] bg-white dark:bg-slate-900 rounded-lg shadow-2xl flex flex-col border border-slate-200 dark:border-slate-800">
                    <header className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800">
                        <h3 className="font-semibold text-lg">AI Assistant</h3>
                        <button onClick={() => setIsOpen(false)} className="p-1 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                            </svg>
                        </button>
                    </header>
                    <div className="flex-1 overflow-y-auto p-4">
                        {messages.map(msg => <ChatBubble key={msg.id} message={msg} />)}
                        <div ref={messagesEndRef} />
                    </div>
                    <form onSubmit={handleSend} className="p-4 border-t border-slate-200 dark:border-slate-800">
                        <div className="flex items-center gap-2">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Ask a question..."
                                className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500"
                                disabled={isLoading}
                            />
                            <button type="submit" disabled={isLoading} className="bg-violet-600 text-white p-2 rounded-md disabled:bg-violet-400 hover:bg-violet-700 transition">
                               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                                </svg>
                            </button>
                        </div>
                    </form>
                </div>
            ) : (
                <button
                    onClick={() => setIsOpen(true)}
                    className="bg-violet-600 text-white rounded-full p-4 shadow-lg hover:bg-violet-700 transition-transform hover:scale-110"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.712 4.33a8.387 8.387 0 011.124 4.316 8.387 8.387 0 01-1.124 4.316m-1.24-8.632a8.387 8.387 0 00-1.124-4.316 8.387 8.387 0 00-4.316 1.124m8.632 1.24a8.387 8.387 0 014.316 1.124m-4.316-1.124a8.387 8.387 0 004.316-1.124M7.288 19.67a8.387 8.387 0 01-1.124-4.316 8.387 8.387 0 011.124-4.316m1.24 8.632a8.387 8.387 0 001.124 4.316 8.387 8.387 0 004.316-1.124m-8.632-1.24a8.387 8.387 0 01-4.316-1.124m4.316 1.124a8.387 8.387 0 00-4.316 1.124" />
                    </svg>
                </button>
            )}
        </div>
    );
};