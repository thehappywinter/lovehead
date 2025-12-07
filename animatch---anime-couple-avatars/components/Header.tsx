import React from 'react';
import { HeartHandshake } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="text-center py-8 px-4">
      <div className="inline-flex items-center justify-center p-3 bg-white rounded-full shadow-md mb-4 animate-bounce-slow">
        <HeartHandshake size={32} className="text-pink-500" />
      </div>
      <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500 mb-2">
        AniMatch
      </h1>
      <p className="text-gray-600 font-medium text-lg max-w-md mx-auto">
        Create perfectly matching anime avatars for you and your special someone.
      </p>
    </header>
  );
};
