import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Info, Volume2, VolumeX, ChevronDown, ChevronUp } from 'lucide-react';
import { tourNodes } from '../data/tourData';

export default function OverlayUI({ currentSceneId }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [infoExpanded, setInfoExpanded] = useState(true);
  const audioRef = useRef(null);

  const currentScene = tourNodes.find(n => n.id === currentSceneId) || tourNodes[0];

  useEffect(() => {
    // Reset audio state when scene changes
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
    }
    // Auto expand info on new scene
    setInfoExpanded(true);
    
    // Auto collapse after 5 seconds for better UX
    const timer = setTimeout(() => {
      setInfoExpanded(false);
    }, 5000);
    
    return () => clearTimeout(timer);
  }, [currentSceneId]);

  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="overlay-ui pointer-events-none" style={{ position: 'absolute', inset: 0, zIndex: 10, pointerEvents: 'none' }}>
      {/* Hidden Audio Element */}
      <audio ref={audioRef} src={currentScene.audio} loop />

      {/* Top Left: Info Panel */}
      <div 
        style={{ 
          position: 'absolute', 
          top: '20px', 
          left: '20px', 
          pointerEvents: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px'
        }}
      >
        {/* Info Toggle Button */}
        <button 
          className="glass-button"
          onClick={() => setInfoExpanded(!infoExpanded)}
          style={{ 
            width: '40px', 
            height: '40px',
            background: infoExpanded ? 'rgba(59, 130, 246, 0.4)' : 'rgba(255, 255, 255, 0.1)'
          }}
        >
          {infoExpanded ? <ChevronUp size={20} /> : <Info size={20} />}
        </button>

        {/* Info Content Card */}
        <div 
          className="glass-panel" 
          style={{ 
            padding: '20px', 
            maxWidth: '300px',
            opacity: infoExpanded ? 1 : 0,
            transform: infoExpanded ? 'translateY(0)' : 'translateY(-10px)',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            pointerEvents: infoExpanded ? 'auto' : 'none'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <h1 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 600 }}>{currentScene.name}</h1>
          </div>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'rgba(255,255,255,0.8)', lineHeight: '1.6' }}>
            {currentScene.description}
          </p>
        </div>
      </div>

      {/* Bottom Center: Audio FAB */}
      <div 
        style={{ 
          position: 'absolute', 
          bottom: '120px', /* Shifted up to avoid GalleryPlugin */
          left: '50%', 
          transform: 'translateX(-50%)',
          pointerEvents: 'auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '12px'
        }}
      >
        <div 
          className="glass-panel fade-in" 
          style={{ 
            padding: '6px 14px', 
            borderRadius: '20px', 
            fontSize: '0.8rem',
            opacity: isPlaying ? 1 : 0,
            transition: 'opacity 0.3s',
            background: 'rgba(59, 130, 246, 0.6)'
          }}
        >
          {isPlaying ? 'Playing Audio' : ''}
        </div>
        <button 
          className="glass-button" 
          onClick={toggleAudio}
          style={{ 
            width: '64px', 
            height: '64px',
            background: isPlaying ? 'rgba(59, 130, 246, 0.3)' : 'rgba(255, 255, 255, 0.1)',
            boxShadow: isPlaying ? '0 0 15px rgba(59, 130, 246, 0.5)' : 'none'
          }}
        >
          {isPlaying ? <Volume2 size={32} /> : <VolumeX size={32} />}
        </button>
      </div>

    </div>
  );
}
