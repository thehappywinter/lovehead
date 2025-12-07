import React from 'react';
import { Sparkles, Dice5 } from 'lucide-react';
import { AvatarStyle, CoupleType, GenerationRequest } from '../types';

interface ControlPanelProps {
  loading: boolean;
  onRequestGenerate: (req: GenerationRequest) => void;
}

const RANDOM_PROMPTS = [
  "Cyberpunk street racers with neon jackets",
  "Magical students in a fantasy library",
  "Cozy winter date with hot cocoa",
  "Demon king and hero in peace",
  "Futuristic mech pilots taking a break",
  "Gothic vampires in a castle",
  "School festival with fireworks background",
  "Space explorers looking at stars"
];

export const ControlPanel: React.FC<ControlPanelProps> = ({ loading, onRequestGenerate }) => {
  const [prompt, setPrompt] = React.useState('');
  const [style, setStyle] = React.useState<AvatarStyle>(AvatarStyle.STANDARD);
  const [coupleType, setCoupleType] = React.useState<CoupleType>(CoupleType.MF);

  const handleRandomPrompt = () => {
    const random = RANDOM_PROMPTS[Math.floor(Math.random() * RANDOM_PROMPTS.length)];
    setPrompt(random);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    onRequestGenerate({ prompt, style, coupleType });
  };

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl p-6 border border-pink-100 w-full max-w-xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-5">
        
        {/* Prompt Input */}
        <div className="space-y-2">
          <label className="block text-sm font-bold text-gray-700">Describe your couple</label>
          <div className="relative">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., Cute cats wearing hoodies, listening to music..."
              className="w-full p-4 pr-12 rounded-xl border-2 border-purple-100 focus:border-purple-400 focus:ring focus:ring-purple-200 transition-all outline-none resize-none h-28 text-gray-700"
              disabled={loading}
            />
            <button
              type="button"
              onClick={handleRandomPrompt}
              className="absolute right-3 bottom-3 text-purple-400 hover:text-purple-600 transition-colors p-1"
              title="Random Prompt"
            >
              <Dice5 size={20} />
            </button>
          </div>
        </div>

        {/* Settings Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          {/* Style Selector */}
          <div className="space-y-1">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide">Art Style</label>
            <select
              value={style}
              onChange={(e) => setStyle(e.target.value as AvatarStyle)}
              className="w-full p-3 rounded-xl bg-purple-50 border border-purple-100 text-gray-700 font-medium focus:outline-none focus:ring-2 focus:ring-purple-200 cursor-pointer"
              disabled={loading}
            >
              {Object.values(AvatarStyle).map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* Type Selector */}
          <div className="space-y-1">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide">Pair Type</label>
            <select
              value={coupleType}
              onChange={(e) => setCoupleType(e.target.value as CoupleType)}
              className="w-full p-3 rounded-xl bg-purple-50 border border-purple-100 text-gray-700 font-medium focus:outline-none focus:ring-2 focus:ring-purple-200 cursor-pointer"
              disabled={loading}
            >
              {Object.values(CoupleType).map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Generate Button */}
        <button
          type="submit"
          disabled={loading || !prompt.trim()}
          className={`w-full py-4 rounded-xl font-bold text-white text-lg shadow-lg flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02] active:scale-[0.98]
            ${loading || !prompt.trim() 
              ? 'bg-gray-300 cursor-not-allowed shadow-none' 
              : 'bg-gradient-to-r from-purple-500 to-pink-500 hover:shadow-purple-500/30'
            }`}
        >
          {loading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Creating Magic...
            </>
          ) : (
            <>
              <Sparkles size={20} />
              Generate Avatars
            </>
          )}
        </button>
      </form>
    </div>
  );
};
