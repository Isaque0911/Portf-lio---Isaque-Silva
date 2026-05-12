'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const GRAYSCALE_COLORS = ['#000000', '#1A1A1A', '#333333', '#4D4D4D', '#666666', '#808080', '#999999', '#B3B3B3'];

interface Dot {
  id: string;
  row: number;
  col: number;
  color: string;
}

export default function InteractiveBackground() {
  const [mounted, setMounted] = useState(false);
  const [dots, setDots] = useState<Dot[]>([]);

  const DOT_SIZE = 4;      
  const SPACING = 16;      
  const ROWS = 10;         

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { damping: 40, stiffness: 100 });
  const smoothY = useSpring(mouseY, { damping: 40, stiffness: 100 });

  useEffect(() => {
    const newDots: Dot[] = [];
    
    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < ROWS - row; col++) {
        newDots.push({
          id: `${row}-${col}`,
          row: row,
          col: col,
          color: GRAYSCALE_COLORS[Math.floor(Math.random() * GRAYSCALE_COLORS.length)],
        });
      }
    }
    
    setDots(newDots);
    setMounted(true);

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const moveTopRightX = useTransform(smoothX, [-1, 1], [-20, 20]);
  const moveTopRightY = useTransform(smoothY, [-1, 1], [-20, 20]);

  const moveBottomLeftX = useTransform(smoothX, [-1, 1], [20, -20]);
  const moveBottomLeftY = useTransform(smoothY, [-1, 1], [20, -20]);

  if (!mounted) return <div className="fixed inset-0 bg-pastel-mesh z-0 pointer-events-none" />;

  return (
    // A mágica acontece aqui: aplicamos o bg-pastel-mesh para as cores animadas
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-pastel-mesh">
      
      {/* Camada de ruído sobre as cores */}
      <div className="absolute inset-0 bg-noise opacity-60 mix-blend-overlay" />

      {/* --- TRIÂNGULO: CANTO SUPERIOR DIREITO --- */}
      <motion.div 
        style={{ x: moveTopRightX, y: moveTopRightY }}
        className="absolute top-0 right-0 w-full h-full z-10"
      >
        {dots.map((dot) => (
          <div
            key={`tr-${dot.id}`}
            className="absolute rounded-full transition-colors duration-1000 mix-blend-difference"
            style={{
              width: DOT_SIZE,
              height: DOT_SIZE,
              top: dot.row * SPACING + 24,   
              right: dot.col * SPACING + 24, 
              backgroundColor: dot.color,
            }}
          />
        ))}
      </motion.div>

      {/* --- TRIÂNGULO: CANTO INFERIOR ESQUERDO --- */}
      <motion.div 
        style={{ x: moveBottomLeftX, y: moveBottomLeftY }}
        className="absolute bottom-0 left-0 w-full h-full z-10"
      >
        {dots.map((dot) => (
          <div
            key={`bl-${dot.id}`}
            className="absolute rounded-full transition-colors duration-1000 mix-blend-difference"
            style={{
              width: DOT_SIZE,
              height: DOT_SIZE,
              bottom: dot.row * SPACING + 24, 
              left: dot.col * SPACING + 24,   
              backgroundColor: dot.color,
            }}
          />
        ))}
      </motion.div>

    </div>
  );
}