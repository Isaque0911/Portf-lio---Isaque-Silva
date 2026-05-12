'use client';

import { motion } from 'framer-motion';

export default function AboutMe() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="max-w-5xl mx-auto px-6 py-24"
    >
      <div className="relative p-8 md:p-12 rounded-3xl backdrop-blur-2xl bg-white/30 border border-white/60 shadow-[0_8px_32px_0_rgba(31,38,135,0.05)] overflow-hidden">
        
        {/* Detalhe de cor no fundo do card - Mudado para Coral */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#FFB7C5] rounded-full blur-[80px] opacity-40 -z-10" />
        
        <div className="flex flex-col md:flex-row gap-10 items-center">
          
          {/* Espaço para a sua Foto de Perfil */}
          <div className="w-48 h-48 md:w-64 md:h-64 shrink-0 rounded-full border-4 border-white/50 overflow-hidden shadow-xl bg-white/20 flex items-center justify-center">
            
            <img 
              src="/imagem/IMG-20230612-WA0114.jpg" 
              alt="Foto de Perfil de Isaque" 
              className="w-full h-full object-cover rounded-full" 
            />
            
          </div>

          {/* Seus Textos */}
          <div className="space-y-6 text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-extrabold text-neutral-800 tracking-tight">
              {/* Gradiente de texto mudado para Blue/Emerald */}
              A mente por trás <br/> dos <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-emerald-500">Resultados</span>.
            </h2>
            
            <div className="w-16 h-1 bg-neutral-800 rounded-full mx-auto md:mx-0" />
            
            <p className="text-neutral-700 text-lg leading-relaxed">
              Sou um desenvolvedor de soluções, instrutor e um líder apaixonado por vendas e tecnologia. 
              Ao longo da minha carreira, percebi que a melhor forma de comunicar uma ideia, vender um produto ou treinar uma equipe é através do movimento, da clareza, humildade, andragogia, empatia e respeito. 
            </p>
            <p className="text-neutral-700 text-lg leading-relaxed">
              De plataformas completas como o A.P.E.X a campanhas e eventos para grandes marcas, meu objetivo é sempre unir tecnologia, informação, pró-atividade e resultado de forma natural e descomplicada.
            </p>
            <p className="text-neutral-700 text-lg leading-relaxed">
                Para quem procura um profissional aplicado, capacitado, criativo e com anos de experiência na área de vendas, treinamento e gestão de pessoas na sua equipe, estou à disposição para somar forças, superar metas e elevar o nível da sua operação.
            </p>
          </div>
        
        </div>
      </div>
    </motion.section>
  );
}