import React, { useState } from 'react';
import { Header } from './components/Header';
import { ControlPanel } from './components/ControlPanel';
import { AvatarDisplay } from './components/AvatarDisplay';
import { generateCoupleAvatars } from './services/geminiService';
import { AvatarState, GenerationRequest } from './types';
import { Heart } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<AvatarState>({
    left: null,
    right: null,
    loading: false,
    error: null,
  });

  const handleGenerate = async (req: GenerationRequest) => {
    setState(prev => ({ ...prev, loading: true, error: null }));
    
    try {
      const { left, right } = await generateCoupleAvatars(req);
      setState({
        left,
        right,
        loading: false,
        error: null,
      });
    } catch (err: any) {
      console.error(err);
      setState(prev => ({
        ...prev,
        loading: false,
        error: "Failed to generate avatars. The AI might be busy or the prompt was blocked. Please try again.",
      }));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-100 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <Header />
        
        <div className="flex flex-col lg:flex-row gap-8 items-start mt-8">
          
          {/* Left Column: Controls */}
          <div className="w-full lg:w-1/3 order-2 lg:order-1 sticky top-8">
             <ControlPanel loading={state.loading} onRequestGenerate={handleGenerate} />
             
             {state.error && (
               <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm text-center">
                 {state.error}
               </div>
             )}

             <div className="mt-8 text-center text-gray-400 text-xs">
               <p>Powered by Google Gemini 2.5 Flash</p>
               <p className="mt-1">Images are unique generated art.</p>
             </div>
          </div>

          {/* Right Column: Display */}
          <div className="w-full lg:w-2/3 order-1 lg:order-2">
            <div className="grid grid-cols-2 gap-4 md:gap-8 items-center justify-center">
              
              <div className="relative">
                <AvatarDisplay 
                  side="Left" 
                  imageSrc={state.left} 
                  loading={state.loading} 
                />
              </div>

              <div className="relative">
                 {/* Decorative Connector */}
                 <div className="absolute top-1/2 -left-4 md:-left-8 transform -translate-y-1/2 z-10 hidden sm:block">
                    <div className="bg-white p-2 rounded-full shadow-md text-pink-400">
                      <Heart size={20} fill="currentColor" />
                    </div>
                 </div>

                <AvatarDisplay 
                  side="Right" 
                  imageSrc={state.right} 
                  loading={state.loading} 
                />
              </div>

            </div>
            
            {/* Context/Prompt Display if result exists */}
            {(state.left && state.right) && !state.loading && (
              <div className="mt-8 text-center animate-fade-in">
                <h3 className="text-xl font-bold text-gray-800 mb-2">Perfect Match!</h3>
                <p className="text-gray-500">Download your avatars and update your profiles.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
