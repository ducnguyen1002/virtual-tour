import React, { useState } from 'react';
import VirtualTour from './components/VirtualTour';
import OverlayUI from './components/OverlayUI';
import { tourNodes } from './data/tourData';

function App() {
  const [currentSceneId, setCurrentSceneId] = useState(tourNodes[0].id);

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden' }}>
      <VirtualTour 
        currentSceneId={currentSceneId} 
        onSceneChange={setCurrentSceneId} 
      />
      <OverlayUI 
        currentSceneId={currentSceneId} 
        onSceneSelect={setCurrentSceneId}
      />
    </div>
  );
}

export default App;
