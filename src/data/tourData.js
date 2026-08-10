export const tourNodes = [
  {
    id: 'scene1',
    panorama: '/panoramas/mockup-pano-1.jpg',
    thumbnail: '/panoramas/mockup-pano-1.jpg',
    name: 'Entrance Hall',
    description: 'Welcome to the virtual tour. This is the entrance hall where you can see the modern architecture.',
    audio: '/audio/mockup-audio-1.mp3',
    map: { x: 300, y: 300 },
    gps: [2.2945, 48.8584],
    links: [
      { nodeId: 'scene2', position: { yaw: 0.8, pitch: 0.1 } },
      { nodeId: 'scene3', position: { yaw: -1.2, pitch: 0 } }
    ]
  },
  {
    id: 'scene2',
    panorama: '/panoramas/mockup-pano-2.jpg',
    thumbnail: '/panoramas/mockup-pano-2.jpg',
    name: 'Main Exhibition',
    description: 'The main exhibition room showcases various beautiful artworks and designs.',
    audio: '/audio/mockup-audio-1.mp3',
    map: { x: 700, y: 300 },
    gps: [2.2946, 48.8584],
    links: [
      { nodeId: 'scene1', position: { yaw: 2.5, pitch: -0.1 } },
      { nodeId: 'scene4', position: { yaw: 0.5, pitch: 0 } }
    ]
  },
  {
    id: 'scene3',
    panorama: '/panoramas/mockup-pano-3.jpg',
    thumbnail: '/panoramas/mockup-pano-3.jpg',
    name: 'Courtyard',
    description: 'Step outside to the spacious courtyard, perfect for relaxing and enjoying the view.',
    audio: '/audio/mockup-audio-1.mp3',
    map: { x: 300, y: 700 },
    gps: [2.2945, 48.8586],
    links: [
      { nodeId: 'scene1', position: { yaw: 1.5, pitch: 0.2 } }
    ]
  },
  {
    id: 'scene4',
    panorama: '/panoramas/mockup-pano-4.jpg',
    thumbnail: '/panoramas/mockup-pano-4.jpg',
    name: 'Observation Deck',
    description: 'Get a sweeping view of the entire area from this elevated observation deck.',
    audio: '/audio/mockup-audio-1.mp3',
    map: { x: 700, y: 700 },
    gps: [2.2946, 48.8586],
    links: [
      { nodeId: 'scene2', position: { yaw: -2.0, pitch: -0.2 } }
    ]
  }
];
