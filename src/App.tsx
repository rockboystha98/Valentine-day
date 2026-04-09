/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';

export default function App() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const [noPosition, setNoPosition] = useState<{x: number, y: number} | null>(null);
  
  const yesButtonSize = noCount * 20 + 16;

  const handleNoInteraction = (e?: React.MouseEvent<HTMLButtonElement> | React.TouchEvent<HTMLButtonElement>) => {
    if (e && e.type === 'touchstart') {
      e.preventDefault();
    }
    
    setNoCount(prev => prev + 1);
    
    // Start running away after 4 clicks
    if (noCount >= 4) {
      const buttonWidth = 150;
      const buttonHeight = 50;
      const maxX = window.innerWidth - buttonWidth;
      const maxY = window.innerHeight - buttonHeight;
      
      setNoPosition({
        x: Math.max(0, Math.floor(Math.random() * maxX)),
        y: Math.max(0, Math.floor(Math.random() * maxY))
      });
    }
  };

  const getNoButtonText = () => {
    const phrases = [
      "No",
      "Are you sure?",
      "Really sure?",
      "Think again!",
      "Last chance!",
      "Surely not?",
      "You might regret this!",
      "Give it another thought!",
      "Are you absolutely certain?",
      "This could be a mistake!",
      "Have a heart!",
      "Don't be so cold!",
      "Change of heart?",
      "Wouldn't you reconsider?",
      "Is that your final answer?",
      "You're breaking my heart ;("
    ];
    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  if (yesPressed) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-pink-50 selection:bg-pink-200">
        <img 
          src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif" 
          alt="bears kissing" 
          className="w-64 h-64 object-cover"
        />
        <h1 className="text-4xl md:text-6xl font-bold text-pink-500 mt-6 text-center animate-bounce">
          Yay!!! I love you! ❤️
        </h1>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-pink-50 p-4 overflow-hidden selection:bg-pink-200 relative">
      <img 
        className="w-64 h-64 object-cover" 
        src="https://media.tenor.com/VIChDQ6sqAQAAAAi/jumping-bear-kids-playing.gif" 
        alt="cute bears" 
      />
      <h1 className="text-3xl md:text-5xl font-bold text-pink-500 text-center my-8 drop-shadow-sm">
        Will you be my Valentine?
      </h1>
      <div className="flex flex-wrap items-center justify-center gap-4 z-10">
        <button
          className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-xl shadow-md hover:shadow-lg transition-colors"
          style={{ fontSize: yesButtonSize }}
          onClick={() => setYesPressed(true)}
        >
          Yes
        </button>
        <button
          onClick={noCount < 5 ? handleNoInteraction : undefined}
          onMouseEnter={noCount >= 5 ? handleNoInteraction : undefined}
          onTouchStart={noCount >= 5 ? handleNoInteraction : undefined}
          className={`bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-xl shadow-md hover:shadow-lg ${noPosition ? 'fixed z-50' : ''}`}
          style={noPosition ? { left: noPosition.x, top: noPosition.y, transition: 'all 0.2s ease' } : { transition: 'all 0.2s ease' }}
        >
          {getNoButtonText()}
        </button>
      </div>
    </div>
  );
}
