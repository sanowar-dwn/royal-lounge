import React from 'react';

const DEFAULT_VIDEO_URL = 'https://assets.mixkit.co/videos/51644/51644-1080.mp4';
const DEFAULT_POSTER_URL =
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1920&auto=format&fit=crop';

const HeroBanner = ({
  videoSrc = DEFAULT_VIDEO_URL,
  poster = DEFAULT_POSTER_URL,
  heightClass = 'h-[50vh] sm:h-64 md:h-72 lg:h-[55vh]',
}) => {
  return (
    <section
      aria-label="Hero Banner"
      className={`relative w-full ${heightClass} overflow-hidden bg-black`}
    >
      <video
        src={videoSrc}
        poster={poster}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="w-full h-full object-cover object-center pointer-events-none select-none"
      />
    </section>
  );
};

export default HeroBanner;
