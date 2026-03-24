import React from 'react';
import { Target, Flag, Shield, History, Globe, Star } from 'lucide-react';

const About = () => {
  return (
    <div className="flex-1 overflow-x-hidden bg-[#f5f2ed]">
      {/* Hero Section */}
      <section className="relative w-full h-[80vh] flex items-center justify-center overflow-hidden bg-[#111]">
        <div className="absolute inset-0 opacity-40">
          <img 
            className="w-full h-full object-cover grayscale brightness-50" 
            src="https://images.unsplash.com/photo-1590424753858-3b4815e80128?q=80&w=2000&auto=format&fit=crop" 
            alt="Elite Operations"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-[#111]/20"></div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-[var(--color-cta)]/20 border border-[var(--color-cta)]/30 backdrop-blur-sm">
            <Star className="w-4 h-4 text-[var(--color-cta)]" />
            <span className="font-space text-[10px] font-black tracking-[0.3em] text-[var(--color-cta)] uppercase italic">NOSSO MANIFESTO</span>
          </div>
          <h1 className="font-bebas text-[clamp(4rem,10vw,8rem)] leading-[0.85] font-black text-white italic tracking-tighter mb-8 drop-shadow-2xl">
            FORÇA BRASIL <br/> 
            <span className="text-[var(--color-cta)]">QUALIDADE</span>
          </h1>
          <p className="font-space text-lg md:text-xl text-[#f5f2ed] opacity-80 uppercase tracking-widest font-bold max-w-2xl mx-auto border-l-4 border-[var(--color-cta)] pl-6 leading-relaxed">
            Nascida para durar, forjada para a realidade. Atuamos com foco na máxima durabilidade e performance para o seu dia a dia.
          </p>
        </div>
      </section>

      {/* Origin Story */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-10 order-2 lg:order-1">
            <div className="space-y-4">
              <span className="font-space text-[10px] font-black text-[#8a9a7a] tracking-widest uppercase">TRADIÇÃO E INOVAÇÃO</span>
              <h2 className="font-bebas text-6xl font-black text-[#111] uppercase leading-none tracking-tight">UMA MARCA DE <span className="text-[var(--color-cta)]">VOCÊS</span></h2>
            </div>
            <div className="space-y-6 text-[#111] opacity-70 font-space text-sm leading-loose uppercase font-bold text-left">
              <p>A Força Brasil nasceu em 2018 com um propósito claro: trazer a excelência dos equipamentos de alta performance para o público brasileiro que não abre mão de qualidade.</p>
              <p>O que começou como uma busca por produtos duráveis para uso pessoal, evoluiu para uma marca completa. Hoje, atendemos clientes que exigem o máximo de resistência em suas atividades diárias e aventuras outdoor.</p>
              <p>Cada detalhe, material e acabamento em nossos produtos é cuidadosamente selecionado. Não vendemos apenas produtos; entregamos confiança e alta durabilidade para quem busca o melhor.</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 pt-8 border-t border-[#111]/10">
              {[
                { label: 'FUNDADA', value: '2018' },
                { label: 'PRODUTOS', value: '500+' },
                { label: 'CLIENTES', value: '15K+' },
              ].map((stat, i) => (
                <div key={i} className="space-y-1">
                  <p className="font-space text-[9px] font-black text-[#8a9a7a] tracking-widest uppercase">{stat.label}</p>
                  <p className="font-bebas text-3xl font-black text-[#111]">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative order-1 lg:order-2 group">
            <div className="absolute -top-10 -right-10 w-full h-full bg-[#8a9a7a]/10 -z-10 transition-transform group-hover:translate-x-2 group-hover:-translate-y-2"></div>
            <div className="p-4 bg-white border border-[#111]/5 shadow-2xl relative overflow-hidden aspect-[4/5]">
               <img className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" src="https://images.unsplash.com/photo-1509652759530-98516087796a?q=80&w=800&auto=format&fit=crop" alt="Tactical Readiness" />
               <div className="absolute inset-0 bg-gradient-to-t from-[#111]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                 <p className="text-white font-space text-[10px] font-black uppercase tracking-[0.3em]">ORIGEM: SÃO PAULO - BRASIL</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values / Pillars */}
      <section className="bg-[#1a1f18] py-24 px-6 md:px-12 text-[#f5f2ed]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-xl text-left">
              <span className="font-space text-[10px] font-black text-[var(--color-cta)] tracking-[0.4em] uppercase mb-4 block">QUALIDADE ABSOLUTA</span>
              <h2 className="font-bebas text-7xl font-black uppercase leading-tight italic">NOSSOS <span className="text-[var(--color-cta)]">PILARES</span></h2>
            </div>
            <p className="font-space text-[11px] font-black uppercase tracking-widest opacity-40 max-w-xs text-left leading-relaxed">PADRÕES DE ÉTICA E QUALIDADE QUE DEFINEM CADA PASSO DA NOSSA EMPRESA.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5 border border-white/5">
            {[
              { icon: Shield, title: 'QUALIDADE SUPERIOR', desc: 'Não aceitamos menos que o padrão superior em durabilidade. Cada item passa por inspeção criteriosa.' },
              { icon: Star, title: 'FUNCIONALIDADE', desc: 'Funcionalismo acima da forma. Nossos produtos são feitos para resolver desafios reais do cotidiano.' },
              { icon: History, title: 'EXPERIÊNCIA', desc: 'Respeitamos nossa história enquanto inovamos com tecnologias de ponta em materiais.' },
              { icon: Flag, title: 'DIVERSIDADE', desc: 'Desenvolvido no Brasil, focado em atender a diversidade do nosso cenário nacional e global.' },
              { icon: Globe, title: 'LOGÍSTICA AGIL', desc: 'Entrega rápida e segura para qualquer coordenada do território nacional.' },
              { icon: Star, title: 'CONFIANÇA', desc: 'Aprovação constante de clientes satisfeitos em todo o país pela nossa transparência.' }
            ].map((pillar, i) => (
              <div key={i} className="bg-[#1a1f18] p-12 group hover:bg-[#CC1616] transition-all duration-500 text-left">
                <pillar.icon className="w-10 h-10 mb-8 text-[#CC1616] transition-colors group-hover:text-white" />
                <h3 className="font-bebas text-3xl font-black uppercase mb-4 group-hover:translate-x-2 transition-transform">{pillar.title}</h3>
                <p className="font-space text-xs font-bold uppercase opacity-50 group-hover:opacity-90 leading-relaxed tracking-wider">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement Banner */}
      <section className="py-24 px-6 bg-white overflow-hidden relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none opacity-[0.03] pointer-events-none">
            <span className="font-bebas text-[30vw] font-black leading-none whitespace-nowrap">FORÇA BRASIL</span>
          </div>

          <div className="max-w-4xl mx-auto text-center relative z-10">
             <h2 className="font-bebas text-6xl font-black uppercase mb-10 text-[#111] italic leading-tight">
               "QUALIDADE NÃO É OPÇÃO. É O NOSSO <span className="text-[var(--color-cta)]">COMPROMISSO</span>."
             </h2>
             <p className="font-space font-bold uppercase text-sm tracking-widest text-[#111] opacity-60 max-w-2xl mx-auto leading-loose italic">
                Nossa visão é clara: ser a referência brasileira em equipamentos duráveis. Seja para o uso diário urbano ou para suas aventuras de final de semana, estamos aqui para oferecer o melhor.
             </p>
              <button className="mt-16 bg-[#111] text-white px-16 py-6 font-bebas text-2xl uppercase tracking-[0.2em] shadow-2xl hover:bg-[var(--color-cta)] transition-all border-none outline-none transform active:scale-95">
                 VER CATÁLOGO COMPLETO
              </button>
          </div>
      </section>
    </div>
  );
};

export default About;
