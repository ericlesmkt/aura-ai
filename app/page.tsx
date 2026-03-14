"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LandingPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play inteligente: só roda se o usuário não tiver interagido
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isAutoPlaying) {
      timer = setInterval(() => {
        setActiveTab((prev) => (prev === 2 ? 0 : prev + 1));
      }, 5000); // Troca a cada 5 segundos
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isAutoPlaying]);

  const handleTabClick = (id: number) => {
    setActiveTab(id);
    setIsAutoPlaying(false); // O "freio de mão": o usuário clicou, a animação automática para!
  };

  return (
    <div className="relative min-h-screen bg-black text-slate-200 font-sans overflow-x-hidden flex flex-col items-center">
      {/* GLOW BACKGROUND PRINCIPAL */}
      <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[800px] md:w-[1000px] h-[600px] bg-gradient-to-tr from-violet-600/20 via-fuchsia-600/20 to-orange-500/10 blur-[120px] rounded-full pointer-events-none z-0"></div>

      {/* NAVEGAÇÃO DA LP */}
      <nav className="absolute top-0 w-full z-40 h-20 flex items-center justify-between px-6 md:px-8 max-w-7xl mx-auto">
        <div className="text-2xl font-semibold tracking-tight text-white flex items-center gap-1">
          AURA<span className="text-fuchsia-500">.AI</span>
        </div>
        <div className="flex gap-4">
          <a href="/login" className="px-5 py-2.5 text-sm font-bold text-white hover:text-fuchsia-400 transition-colors">Entrar</a>
          <a href="/login?tab=register" className="px-5 py-2.5 bg-white text-black text-sm font-bold rounded-xl hover:bg-slate-200 transition-colors shadow-[0_0_15px_rgba(255,255,255,0.2)]">Criar Conta</a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 flex flex-col items-center text-center mt-32 md:mt-40 mb-32">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8">
          <span className="w-2 h-2 rounded-full bg-fuchsia-500 animate-pulse"></span>
          <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">O Método Validado para 2026</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white leading-[1.05] max-w-5xl">
          Roteiros virais,<br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-500 to-orange-500">
            criados em segundos.
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-400 mt-8 max-w-2xl font-light leading-relaxed">
          Pare de perder horas olhando para a tela em branco. A AURA.AI domina a psicologia da retenção e gera scripts prontos para gravar, desenhados para dominar o algoritmo.
        </p>
        
        <div className="mt-12 flex flex-col sm:flex-row gap-5 w-full sm:w-auto">
          <a href="/login?tab=register" className="group relative px-8 py-4 bg-white text-black font-bold rounded-xl overflow-hidden hover:scale-[1.02] transition-transform text-center shadow-[0_0_30px_rgba(255,255,255,0.15)]">
            <span className="relative z-10 flex items-center justify-center gap-2 text-base">
              Gerar Roteiro Agora
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </span>
          </a>
          <a href="#demo" onClick={(e) => { e.preventDefault(); document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' }); }} className="px-8 py-4 bg-[#111] border border-white/10 text-white font-bold rounded-xl hover:bg-[#1a1a1a] transition-colors text-center text-base">
            Ver como funciona ↓
          </a>
        </div>
      </header>

      {/* SEÇÃO DEMO (O MOCKUP INTERATIVO) */}
      <section id="demo" className="relative z-10 w-full max-w-6xl mx-auto px-6 pb-40">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">De uma ideia vaga a um <span className="text-fuchsia-400">roteiro magnético</span>.</h2>
          <p className="text-slate-400 mt-3">Veja a engenharia por trás do método AURA agindo em tempo real.</p>
        </div>

        {/* CONTROLES DO SLIDER (TABS) */}
        <div className="flex flex-col md:flex-row justify-center gap-4 mb-8">
          {[
            { id: 0, title: '1. Contexto Simples', desc: 'Você digita o básico' },
            { id: 1, title: '2. Engenharia AURA', desc: 'A IA calcula a retenção' },
            { id: 2, title: '3. Roteiro Pronto', desc: 'Script visual e áudio' }
          ].map((tab) => (
            <button 
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              className={`flex-1 flex flex-col items-start p-4 rounded-2xl border text-left transition-all duration-300 ${activeTab === tab.id ? 'bg-[#111] border-fuchsia-500/50 shadow-[0_0_20px_rgba(217,70,239,0.1)]' : 'bg-[#050505] border-white/5 hover:border-white/20'}`}
            >
              <span className={`text-sm font-bold mb-1 ${activeTab === tab.id ? 'text-white' : 'text-slate-400'}`}>{tab.title}</span>
              <span className="text-xs text-slate-500">{tab.desc}</span>
            </button>
          ))}
        </div>

        {/* MOCKUP DO SISTEMA */}
        <div className="relative w-full rounded-3xl border border-white/10 bg-[#050505] shadow-2xl overflow-hidden min-h-[500px]">
          {/* Top bar (Estilo Mac) */}
          <div className="h-12 border-b border-white/5 bg-[#080808] flex items-center px-6 gap-2">
            <div className="w-3 h-3 rounded-full bg-slate-700"></div>
            <div className="w-3 h-3 rounded-full bg-slate-700"></div>
            <div className="w-3 h-3 rounded-full bg-slate-700"></div>
            <div className="mx-auto text-xs font-mono text-slate-600">gerador-aura.exe</div>
          </div>

          <div className="p-6 md:p-10 relative h-full">
            <AnimatePresence mode="wait">
              
              {/* SLIDE 1: O INPUT */}
              {activeTab === 0 && (
                <motion.div key="step1" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex flex-col gap-6 max-w-2xl mx-auto">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Produto ou Negócio</label>
                    <div className="w-full h-12 bg-[#0A0A0A] border border-white/10 rounded-xl px-4 flex items-center text-white font-mono text-sm border-l-2 border-l-fuchsia-500">
                      Clínica de Estética (Botox)
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">A Oferta</label>
                    <div className="w-full h-20 bg-[#0A0A0A] border border-white/10 rounded-xl p-4 flex items-start text-slate-300 font-mono text-sm">
                      Botox preventivo para mulheres de 30 anos. Acabar com as linhas finas antes que marquem a pele.
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-1 space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase">Tom da Persona</label>
                      <div className="w-full h-12 bg-[#0A0A0A] border border-white/10 rounded-xl px-4 flex items-center text-slate-300 font-mono text-sm">Mentor Estratégico</div>
                    </div>
                    <div className="flex-1 space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase">Duração</label>
                      <div className="w-full h-12 bg-[#0A0A0A] border border-white/10 rounded-xl px-4 flex items-center text-slate-300 font-mono text-sm">45 Segundos</div>
                    </div>
                  </div>
                  <button disabled className="mt-4 w-full h-14 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-bold opacity-80 cursor-default flex items-center justify-center gap-2">
                    Aplicar Método AURA <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                  </button>
                </motion.div>
              )}

              {/* SLIDE 2: O LOADING ANIMADO */}
              {activeTab === 1 && (
                <motion.div key="step2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="relative w-24 h-24 flex items-center justify-center mb-8">
                    <div className="absolute inset-0 rounded-full border-t-2 border-fuchsia-500 animate-spin"></div>
                    <div className="absolute inset-2 rounded-full border-r-2 border-orange-500 animate-[spin_2s_linear_infinite_reverse]"></div>
                    <div className="absolute inset-0 bg-gradient-to-tr from-violet-600 to-fuchsia-600 rounded-full opacity-20 animate-pulse"></div>
                  </div>
                  <h2 className="text-2xl font-semibold tracking-tight text-white font-sans animate-pulse">Injetando a copy...</h2>
                  <p className="text-slate-500 text-sm mt-2 font-mono">Calculando cadência de palavras e retenção de 3s</p>
                </motion.div>
              )}

              {/* SLIDE 3: O RESULTADO AURA */}
              {activeTab === 2 && (
                <motion.div key="step3" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex flex-col gap-6 w-full max-h-[500px] overflow-y-auto custom-scrollbar pr-2 pb-10">
                  <div className="mb-2">
                    <div className="text-fuchsia-500 text-xs font-bold uppercase tracking-widest mb-1">Copy Validada</div>
                    <h3 className="text-2xl font-bold text-white">A Mentira do Corretivo</h3>
                  </div>

                  {/* BLOCO A */}
                  <div className="bg-[#0A0A0A] border border-white/5 p-5 rounded-2xl flex flex-col md:grid md:grid-cols-12 gap-4 items-center">
                    <div className="col-span-1"><div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center font-black text-lg">A</div></div>
                    <div className="col-span-11"><p className="text-white text-lg font-medium leading-relaxed">"Posso ser sincera? Sua maquiagem não está craquelando porque o corretivo é ruim."</p></div>
                  </div>

                  {/* BLOCO U */}
                  <div className="bg-[#0A0A0A] border border-white/5 p-5 rounded-2xl flex flex-col md:grid md:grid-cols-12 gap-4 items-center">
                    <div className="col-span-1"><div className="w-10 h-10 rounded-xl bg-fuchsia-500/10 text-fuchsia-500 flex items-center justify-center font-black text-lg">U</div></div>
                    <div className="col-span-11"><p className="text-white text-lg font-medium leading-relaxed">"Aos 30 anos, a gente culpa a base. Mas a verdade é que a sua pele começou a vincar, e nenhum creme do mundo preenche isso."</p></div>
                  </div>

                  {/* BLOCO R */}
                  <div className="bg-[#0A0A0A] border border-white/5 p-5 rounded-2xl flex flex-col md:grid md:grid-cols-12 gap-4 items-center">
                    <div className="col-span-1"><div className="w-10 h-10 rounded-xl bg-violet-400/10 text-violet-400 flex items-center justify-center font-black text-lg">R</div></div>
                    <div className="col-span-11"><p className="text-white text-lg font-medium leading-relaxed">"Aqui na clínica, o segredo é o Botox Preventivo. Não é para congelar seu rosto, é para relaxar o músculo antes que a ruga quebre a pele. São 15 minutos, e você volta pro trabalho na mesma hora."</p></div>
                  </div>

                  {/* BLOCO A_FINAL */}
                  <div className="bg-[#0A0A0A] border border-white/5 p-5 rounded-2xl flex flex-col md:grid md:grid-cols-12 gap-4 items-center">
                    <div className="col-span-1"><div className="w-10 h-10 rounded-xl bg-cyan-400/10 text-cyan-400 flex items-center justify-center font-black text-lg">A</div></div>
                    <div className="col-span-11"><p className="text-white text-lg font-medium leading-relaxed">"Quer parar de gastar com maquiagem que não resolve? Clica no link e agenda sua avaliação."</p></div>
                  </div>

                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </div>

        <div className="mt-16 text-center">
          <a href="/login?tab=register" className="inline-block px-10 py-5 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-bold rounded-2xl hover:scale-[1.03] transition-transform shadow-[0_0_40px_rgba(217,70,239,0.3)] text-lg">
            Quero Criar Roteiros Assim →
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full border-t border-white/5 py-8 text-center text-slate-600 text-sm bg-black z-10">
        <p>&copy; 2026 AURA.AI by Chama Inside. Todos os direitos reservados.</p>
      </footer>

      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #333; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #555; }
        html { scroll-behavior: smooth; }
      `}} />
    </div>
  );
}