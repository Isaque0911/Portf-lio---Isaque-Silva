import React from 'react';

export default function VideoCard({ video }) {
  // A mágica da proporção: se o vídeo for vertical, usamos 9/16. Se não, 16/9.
  const proporcao = video.vertical ? 'aspect-[9/16]' : 'aspect-video';

  return (
    <div className={`relative w-full overflow-hidden rounded-xl bg-gray-900 ${proporcao}`}>
      <video
        src={video.url}
        className="h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
      />
      
      {/* Texto Suspenso: O fundo é um gradiente escuro que só aparece quando passamos o mouse (hover) */}
      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/20 to-transparent p-6 opacity-0 transition-opacity duration-300 hover:opacity-100">
        <h3 className="text-xl font-bold text-white">{video.title}</h3>
      </div>
    </div>
  );
}