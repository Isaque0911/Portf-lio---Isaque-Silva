import VideoGallery from '@/components/VideoGallery';
import InteractiveBackground from '@/components/InteractiveBackground';
import ScrollLine from '@/components/ScrollLine'; // <-- IMPORTAÇÃO
import AboutMe from '@/components/AboutMe'; // <-- ADICIONE AQUI
import Footer from '@/components/Footer';   // <-- ADICIONE AQUI

  const meusVideos = [
  {
    id: 1,
    titulo: 'Evento de Lançamento Família Galaxy Z',
    descricao: 'Olá! Que bom ter você por aqui. Eu sou o Isaque Silva. Sou movido pela intersecção entre tecnologia, comunicação e educação. Meu trabalho é garantir que as pessoas não apenas recebam uma informação, mas a absorvam e a utilizem com excelência. Ao longo da minha trajetória, fui testado nos maiores palcos corporativos. Liderei imersões intensas e Roadshows estratégicos da Samsung, onde meu maior desafio e triunfo foi manter grandes plateias focadas, engajadas e cheias de energia durante até 6 horas de treinamento ininterrupto. Com um olhar apurado e uma mentalidade focada na performance, crio capacitações que preparam equipes para qualquer lançamento ou desafio do mercado. Navegue pelo meu portfólio para conhecer as experiências, plataformas e resultados que venho construindo ao longo dessa jornada.',
    url: 'https://www.youtube.com/embed/e8xc5QmbtWo?autoplay=1&mute=1&loop=1&playlist=e8xc5QmbtWo&controls=1&modestbranding=1&rel=0&playsinline=1',
    type: 'youtube',
    vertical: true
  },
  {
    id: 2,
    titulo: 'Pílulas de Conhecimento',
    descricao: 'Sempre fui (e sou ainda), uma pessoa que gosta de criar. Havia na equipe uma grande dificuldade de conseguir fixar alguns conhecimentos em específico sobre os nossos lançamentos por isso comecei a criar vários vídeos rápidos e curtos sobre recursos, técnicas de venda e informações de tecnologia para enriquecer ainda mais o conhecimento dos meu liderados. Isso me forçou a sair da zona de conforto mas foi uma iniciativa própria que ajudou a desenvolver muito as minhas habilidades de criação de conteúdo, edição, desenvolvimento de metodologias de vendas e desenvolvimento de materiais didáticos para a equipe.',
    url: 'https://www.youtube.com/embed/KXZ_mZS9hfY?autoplay=1&mute=1&loop=1&playlist=KXZ_mZS9hfY&controls=1&modestbranding=1&rel=0&playsinline=1',
    type: 'youtube',
    vertical: true
  },
  {
    id: 3,
    titulo: 'Cursos Completos',
    descricao: 'Uma das minhas grandes paixões sempre foi ensinar, desenvolver e potencializar. Desde a infância sempre fui apaixonado por tecnologia. Foram anos estudando para que eu conseguisse adquirir conhecimento suficiente para não apenas ensinar os funcionários que estava debaixo da minha responsabilidade como também munir os meus colegas instrutores de conhecimento também. Por isso desenvolvi uma plataforma inteira de treinamento que você vai conhecer em breve. Onde eu também os ensinava tudo sobre tecnologia.',
    url: 'https://www.youtube.com/embed/_XRBu68yAQ0?autoplay=1&mute=1&loop=1&playlist=_XRBu68yAQ0&controls=1&modestbranding=1&rel=0&playsinline=1',
    type: 'youtube',
    vertical: true
  },
  {
    id: 4,
    titulo: 'Sessões de Cinema',
    descricao: 'Com todos esses anos trabalhando nesse ramo eu consegui desenvolver muito minhas habilidades e comecei a receber oportunidades incriveis de conduzir eventos gigantescos não só para Samsung como também para os parceiros dela. Onde diversas vezes fui convidado pra falar não só de tecnologia como também de estratégias de vendas para potencializar ainda mais o poder de argumentação de vendedores, supervisores e gerentes, contorno de objeções, visões de oportunidade e também encorajar equipes para grandes datas ddo comércio como em BlackFriday por exemplo. Implementando a visão do parceiro dentro da apresentação do conteúdo que a minha companhia solicitava.',
    url: 'https://www.youtube.com/embed/NqoWrpnphsM?autoplay=1&mute=1&loop=1&playlist=NqoWrpnphsM&controls=1&modestbranding=1&rel=0&playsinline=1',
    type: 'youtube',
    vertical: false
  },
  {
    id: 5,
    titulo: 'Lives de Treinamento para todo Brasil',
    descricao: 'Além de tudo o que você já viu, nos grandes lançamentos a Samsung me convidava para apresentar as suas lives de lançamento para trazer a estratégia de vendas que seria aplicada em todo o território nacional, o que trouxe para mim uma grande visibilidade a nível Brasil como apresentador das MegaLive de Lançamentos da Samsung.',
    url: 'https://www.youtube.com/embed/5IYEknHR-XA?autoplay=1&mute=1&start=702&controls=1&modestbranding=1&rel=0&playsinline=1',
    type: 'youtube',
    vertical: false
  },
  {
    id: 6,
    titulo: 'A.P.E.X Academia De Performance e Excelência',
    descricao: 'Um dos projetos mais divertidos que eu desenvolvi; A.P.E.X uma plataforma de treinamento inteiramente desenvolvida por mim onde os intrutores de treinamento da Samsung podiam não apenas aprender mais sobre o universo Samsung como também ter um dashboard personalizado só pra ele onde eles conseguiam acompanhar, controlar e planejar toda a rota de visitas em lojas e eventos que ele faria no mês com uma roupagem personalizada para que fosse fácil visualmente cada instrutor saber onde tinha que ir e o que tinha que fazer em cada loja. E caso ele estivesse sem algum material didático na prórpria plataforma eles conseguiria encontrar todos os nossos conetúdos de treinamento de forma rápida e fácil. Se ele não soubesse sobre algum conteúdo específico na plataforma já tinham os vídeos ensinando-lhes a como apresentar esse conteúdo para os os funcionários que estivesse debaixo do "guarda-chuva" daquele instrutor.',
    url: 'https://www.youtube.com/embed/juoAxRs3y5o?autoplay=1&mute=1&loop=1&playlist=juoAxRs3y5o&controls=1&modestbranding=1&rel=0&playsinline=1',
    type: 'youtube',
    vertical: false,
    destaque: true
  },
];

export default function Home() {
  return (
    <main className="relative min-h-screen text-neutral-800 font-sans overflow-x-hidden">
      
      <InteractiveBackground />
      {/* Passo 2: A linha entra aqui, presa apenas a esta página */}
      <ScrollLine />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-16 text-center">
      
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-neutral-800 drop-shadow-sm">
          Olá, conheça um pouco sobre mim.
        </h1>
        <p className="text-lg md:text-xl text-neutral-600 max-w-2xl mx-auto mb-12 leading-relaxed">
          Mais do que um colaborador, um desenvolvedor de soluções.
        </p>
      </div>

      

      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-20">
        <VideoGallery videos={meusVideos} />
      </section>

      {/* --- NOVAS SEÇÕES AQUI --- */}
      <AboutMe />
      <Footer />

    </main>
  );
}