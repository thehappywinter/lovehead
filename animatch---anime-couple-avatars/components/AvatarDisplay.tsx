import React from 'react';
import { Download, Heart, Share2, ZoomIn } from 'lucide-react';

interface AvatarDisplayProps {
  imageSrc: string | null;
  side: 'Left' | 'Right';
  loading: boolean;
}

export const AvatarDisplay: React.FC<AvatarDisplayProps> = ({ imageSrc, side, loading }) => {
  const handleDownload = () => {
    if (!imageSrc) return;
    const link = document.createElement('a');
    link.href = imageSrc;
    link.download = `animatch-${side.toLowerCase()}-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col items-center gap-3 w-full">
      <div className="relative group w-full aspect-square rounded-3xl overflow-hidden bg-white shadow-lg border-4 border-white ring-1 ring-purple-100 transition-all hover:shadow-2xl">
        {loading ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-50 text-gray-400">
             <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-500 rounded-full animate-spin mb-4"></div>
             <p className="text-sm font-medium animate-pulse">Painting...</p>
          </div>
        ) : imageSrc ? (
          <>
            <img 
              src={imageSrc} 
              alt={`${side} avatar`} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            />
            {/* Overlay Actions */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 backdrop-blur-[2px]">
              <button 
                onClick={handleDownload}
                className="p-3 bg-white text-purple-600 rounded-full hover:bg-purple-50 hover:scale-110 transition-all shadow-lg"
                title="Download"
              >
                <Download size={24} />
              </button>
            </div>
          </>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-purple-50/50 text-purple-300">
            <Heart size={48} className="mb-2 opacity-50" />
            <p className="text-sm font-medium">Your avatar will appear here</p>
          </div>
        )}
        
        {/* Label Badge */}
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-purple-800 shadow-sm border border-purple-100">
          {side}
        </div>
      </div>
    </div>
  );
};
