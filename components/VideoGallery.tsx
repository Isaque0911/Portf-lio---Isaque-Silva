'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

interface VideoItem {
  id?: string | number;
  titulo?: string;
  descricao?: string;
  url?: string;
  type: 'youtube' | 'link' | 'local';
  vertical: boolean;
  destaque?: boolean;
}

function VideoPlayer({ video }: { video: VideoItem }) {
  const [isMuted, setIsMuted] = useState(true);
  
  const proporcao = video.vertical 
    ? (video.destaque ? 'aspect-[9/16] w-full max-w-2xl mx-auto' : 'aspect-[9/16] max-h-[80vh]') 
    : 'aspect-video w-full';

  if (video.type === 'youtube') {
    return (
      <div className={`relative rounded-3xl overflow-hidden backdrop-blur-2xl bg-white/30 border border-white/60 shadow-lg flex justify-center ${proporcao}`}>
        <iframe 
          src={video.url} 
          title={video.titulo}
          className="absolute inset-0 w-full h-full rounded-3xl"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
      </div>
    );
  }

  return (
    <div 
      className={`relative rounded-3xl overflow-hidden backdrop-blur-2xl bg-white/30 border border-white/60 shadow-[0_8px_32px_0_rgba(31,38,135,0.05)] cursor-pointer group flex justify-center ${proporcao}`}
      onClick={() => setIsMuted(!isMuted)}
    >
      <video
        autoPlay
        loop
        muted={isMuted}
        playsInline
        className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-90 transition-opacity duration-300 group-hover:opacity-100"
      >
        <source src={video.url} type="video/mp4" />
      </video>

      <div className="absolute top-4 right-4 z-20 w-12 h-12 rounded-full bg-white/50 backdrop-blur-md border border-white/80 flex items-center justify-center text-neutral-800 shadow-sm opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white/80 hover:scale-105">
        {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
      </div>
    </div>
  );
}

interface VideoGalleryProps {
  videos?: VideoItem[];
}

export default function VideoGallery({ videos = [] }: VideoGalleryProps) {
  if (videos.length === 0) return null;

  return (
    <div className="flex flex-col gap-32">
      {videos.map((video, index) => {
        const isDestaque = !!video.destaque;
        const isEven = index % 2 === 0;

        return (
          <motion.div 
            key={video.id || index}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            // --- A MÁGICA ACONTECE AQUI ---
            // Se for destaque, usamos 'flex-col-reverse' para jogar o texto para cima
            className={`flex gap-10 lg:gap-16 ${
              isDestaque 
                ? 'flex-col-reverse items-center text-center' 
                : `flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} lg:items-center`
            }`}
          >
            {/* Bloco do Vídeo (Visivelmente em baixo quando é destaque) */}
            <div className={`w-full ${isDestaque ? '' : 'lg:w-1/2'}`}>
              <VideoPlayer video={video} />
            </div>

            {/* Bloco do Texto (Visivelmente no topo quando é destaque) */}
            <div className={`w-full space-y-6 ${isDestaque ? 'max-w-4xl' : 'lg:w-1/2'}`}>
              
              <div className={`flex flex-wrap gap-3 ${isDestaque ? 'justify-center' : ''}`}>
                {isDestaque && (
                  <div className="inline-block px-4 py-1.5 rounded-full bg-[#1A1A1A] border border-neutral-700 text-[#F5F5DC] text-xs font-bold tracking-widest uppercase shadow-xl">
                    ⭐ Meu Grande Projeto
                  </div>
                )}
                
              </div>
              
              <h2 className={`font-extrabold text-neutral-800 tracking-tight ${isDestaque ? 'text-5xl md:text-6xl' : 'text-4xl md:text-5xl'}`}>
                {video.titulo}
              </h2>
              
              <div className={`w-16 h-1 bg-neutral-800 rounded-full ${isDestaque ? 'mx-auto' : ''}`} />
              
              <div className="p-6 md:p-8 rounded-3xl backdrop-blur-xl bg-white/20 border border-white/50 shadow-[0_4px_24px_0_rgba(0,0,0,0.02)]">
                <p className="text-neutral-700 text-lg md:text-xl leading-relaxed">
                  {video.descricao}
                </p>
              </div>

            </div>
          </motion.div>
        );
      })}
    </div>
  );
}