import React, { useRef, useEffect } from 'react';
import { ReactPhotoSphereViewer } from 'react-photo-sphere-viewer';
import { VirtualTourPlugin } from '@photo-sphere-viewer/virtual-tour-plugin';
import { MarkersPlugin } from '@photo-sphere-viewer/markers-plugin';
import { GalleryPlugin } from '@photo-sphere-viewer/gallery-plugin';
import { MapPlugin } from '@photo-sphere-viewer/map-plugin';
import { PlanPlugin } from '@photo-sphere-viewer/plan-plugin';

// CSS Imports
import '@photo-sphere-viewer/core/index.css';
import '@photo-sphere-viewer/virtual-tour-plugin/index.css';
import '@photo-sphere-viewer/markers-plugin/index.css';
import '@photo-sphere-viewer/gallery-plugin/index.css';
import '@photo-sphere-viewer/map-plugin/index.css';
import '@photo-sphere-viewer/plan-plugin/index.css';
import 'leaflet/dist/leaflet.css';

import { tourNodes } from '../data/tourData';

export default function VirtualTour({ currentSceneId, onSceneChange }) {
  const psvRef = useRef(null);
  const virtualTourRef = useRef(null);
  const isInitializing = useRef(true);

  const handleReady = (instance) => {
    psvRef.current = instance;
    const vt = instance.getPlugin(VirtualTourPlugin);
    virtualTourRef.current = vt;
    
    vt.setNodes(tourNodes, currentSceneId);
    
    // Listen to node change events to update parent state
    vt.addEventListener('node-changed', ({ node }) => {
      if (node && node.id) {
        onSceneChange(node.id);
      }
    });
    
    isInitializing.current = false;
  };

  useEffect(() => {
    // If currentSceneId changes from external source (like quick jump menu)
    if (!isInitializing.current && virtualTourRef.current) {
      const current = virtualTourRef.current.getCurrentNode();
      if (current && current.id !== currentSceneId) {
        virtualTourRef.current.setCurrentNode(currentSceneId);
      }
    }
  }, [currentSceneId]);

  const plugins = [
    [MarkersPlugin, {}],
    [GalleryPlugin, {
      items: tourNodes.map(node => ({
        id: node.id,
        panorama: node.panorama,
        thumbnail: node.thumbnail,
        name: node.name
      })),
      visibleOnLoad: true,
      hideOnClick: false
    }],
    [MapPlugin, {
      imageUrl: 'https://photo-sphere-viewer.js.org/assets/map.png',
      center: { x: 500, y: 500 },
      rotation: '120deg',
      size: '200px',
      position: 'bottom right',
      visibleOnLoad: true
    }],
    [PlanPlugin, {
      coordinates: [2.2945, 48.8584],
      bearing: 0,
      defaultZoom: 17,
      size: '200px',
      position: 'top right',
      visibleOnLoad: true,
      layers: [{
        name: 'OpenStreetMap',
        urlTemplate: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
      }]
    }],
    [VirtualTourPlugin, {
      positionMode: 'manual',
      renderMode: '3d',
      map: {
        imageUrl: 'https://photo-sphere-viewer.js.org/assets/map.png'
      }
    }]
  ];

  return (
    <ReactPhotoSphereViewer
      src={tourNodes[0].panorama}
      height="100vh"
      width="100vw"
      plugins={plugins}
      onReady={handleReady}
      navbar={false}
      defaultYaw={0}
      defaultPitch={0}
      touchmoveTwoFingers={true}
      mousewheelCtrlKey={true}
    />
  );
}
