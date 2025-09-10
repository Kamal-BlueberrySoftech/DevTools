import React, { useState } from 'react';

export const GradientCreator: React.FC = () => {
    const [color1, setColor1] = useState('#8B5CF6');
    const [color2, setColor2] = useState('#EC4899');
    const [angle, setAngle] = useState(90);
    const [copySuccess, setCopySuccess] = useState(false);

    const gradient = `linear-gradient(${angle}deg, ${color1}, ${color2})`;

    const handleCopy = () => {
        navigator.clipboard.writeText(`background: ${gradient};`);
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 2000);
    };

    return (
        <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold mb-1 text-slate-900 dark:text-white">Gradient Creator</h2>
            <p className="text-slate-500 dark:text-slate-400 mb-6">Create beautiful CSS gradients and copy the code.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Preview */}
                <div
                    className="h-80 w-full rounded-lg shadow-lg"
                    style={{ background: gradient }}
                />

                {/* Controls */}
                <div className="space-y-6 bg-white dark:bg-slate-800/50 p-6 rounded-lg">
                    <div className="flex items-center justify-between">
                        <label htmlFor="color1" className="font-medium text-slate-700 dark:text-slate-300">Color 1</label>
                        <div className="flex items-center gap-2">
                           <span className="font-mono text-sm text-slate-500">{color1}</span>
                           <input id="color1" type="color" value={color1} onChange={e => setColor1(e.target.value)} className="w-8 h-8 rounded border-none cursor-pointer bg-transparent" style={{'WebkitAppearance': 'none', 'MozAppearance': 'none', 'appearance': 'none'}} />
                        </div>
                    </div>
                     <div className="flex items-center justify-between">
                        <label htmlFor="color2" className="font-medium text-slate-700 dark:text-slate-300">Color 2</label>
                         <div className="flex items-center gap-2">
                            <span className="font-mono text-sm text-slate-500">{color2}</span>
                            <input id="color2" type="color" value={color2} onChange={e => setColor2(e.target.value)} className="w-8 h-8 rounded border-none cursor-pointer bg-transparent" style={{'WebkitAppearance': 'none', 'MozAppearance': 'none', 'appearance': 'none'}} />
                        </div>
                    </div>
                    <div>
                        <label htmlFor="angle" className="font-medium text-slate-700 dark:text-slate-300">Angle: {angle}°</label>
                        <input
                            id="angle"
                            type="range"
                            min="0"
                            max="360"
                            value={angle}
                            onChange={e => setAngle(Number(e.target.value))}
                            className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer mt-2"
                        />
                    </div>

                    <div className="bg-slate-100 dark:bg-slate-900 p-4 rounded-md font-mono text-sm text-slate-700 dark:text-slate-300 relative">
                        <code>
                            background: {gradient};
                        </code>
                        <button onClick={handleCopy} className="absolute top-2 right-2 text-xs font-semibold text-violet-600 hover:text-violet-700">
                           {copySuccess ? 'Copied!' : 'Copy'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
