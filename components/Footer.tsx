export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 mt-12 backdrop-blur-xl bg-white/10 border-t border-white/30">
      <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Marca */}
        <div className="text-center md:text-left">
          <h3 className="text-2xl font-extrabold text-neutral-800 tracking-tight">Obrigado por ter vindo até aqui.</h3>
          <p className="text-neutral-600 mt-1">Se gostou do que viu me mande uma mensagem ou me contate nas minhas redes sociais.</p>  
        </div>

        {/* Redes Sociais */}
        <div className="flex gap-4">
          
          {/* WhatsApp (Substituiu o Linkedin) */}
          <a 
            href="https://wa.me/5519992746403?text=Ol%C3%A1%2C%20Isaque!%20Acabei%20de%20ver%20o%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar." 
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-white/30 border border-white/50 text-neutral-700 hover:bg-white/60 hover:scale-110 hover:text-green-600 transition-all shadow-sm"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9" /><path d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1" /></svg>
          </a>
          
          {/* Instagram */}
          <a href="https://www.instagram.com/zack_tech.ofc?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" className="p-3 rounded-full bg-white/30 border border-white/50 text-neutral-700 hover:bg-white/60 hover:scale-110 hover:text-pink-600 transition-all shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
          </a>
          
          {/* Youtube */}
          <a href="https://www.youtube.com/@ZackTech-Ofc" className="p-3 rounded-full bg-white/30 border border-white/50 text-neutral-700 hover:bg-white/60 hover:scale-110 hover:text-red-600 transition-all shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>
          </a>
          
          {/* Email */}
          <a href="mailto:seuemail@exemplo.com" className="p-3 rounded-full bg-white/30 border border-white/50 text-neutral-700 hover:bg-white/60 hover:scale-110 hover:text-neutral-900 transition-all shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
          </a>
          
        </div>

      </div>
      
      {/* Direitos Autorais */}
      <div className="border-t border-white/20 py-6 text-center text-neutral-500 text-sm">
        &copy; {currentYear} Todos os direitos reservados.
      </div>
    </footer>
  );
}