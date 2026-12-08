export type Memory = { path: string; caption?: string; date?: string; category?: string; featured?: boolean }
export type VideoMemory = { path: string; label: string }

// Personal media imported from the supplied Siddhi folder. Add captions or dates only when you want to.
export const memories: Memory[] = [
  { path: '/images/memories/photo-01.jpg', featured: true }, { path: '/images/memories/photo-02.jpg' },
  { path: '/images/memories/photo-03.png' }, { path: '/images/memories/photo-04.jpg', featured: true },
  { path: '/images/memories/photo-05.jpg' }, { path: '/images/memories/photo-06.jpg' },
  { path: '/images/memories/photo-07.jpg' }, { path: '/images/memories/photo-08.jpg', featured: true },
  { path: '/images/memories/photo-09.jpg' }, { path: '/images/memories/photo-10.jpg' },
  { path: '/images/memories/photo-11.png' }, { path: '/images/memories/photo-12.jpg' },
  { path: '/images/memories/photo-13.jpg' }, { path: '/images/memories/photo-14.jpg' },
  { path: '/images/memories/photo-15.jpg', featured: true }, { path: '/images/memories/photo-16.jpg' },
  { path: '/images/memories/photo-17.jpg' }, { path: '/images/memories/photo-18.jpg' },
  { path: '/images/memories/photo-19.jpg' }, { path: '/images/memories/photo-20.jpg' }
]

export const videoMemories: VideoMemory[] = [
  { path: '/videos/memories/video-01.mp4', label: 'Video memory 01' },
  { path: '/videos/memories/video-02.mp4', label: 'Video memory 02' },
  { path: '/videos/memories/video-03.mp4', label: 'Video memory 03' },
  { path: '/videos/memories/video-04.mp4', label: 'Video memory 04' },
  { path: '/videos/memories/video-05.mp4', label: 'Video memory 05' },
  { path: '/videos/memories/video-06.mov', label: 'Video memory 06' }
]
