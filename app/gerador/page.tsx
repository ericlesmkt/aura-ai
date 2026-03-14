"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } }
};

const loadingPhrases = [
  "Injetando a copy...",
  "Aplicando princípios de clareza...",
  "Calculando ritmo de respiração...",
  "Cortando linguagem de publicidade...",
];

export default function Home() {
  const [appState, setAppState] = useState<'idle' | 'generating' | 'success'>('idle');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [copied, setCopied] = useState(false);

  // Estados dos Dados do Formulário
  const [niche, setNiche] = useState('');
  const [offer, setOffer] = useState('');
  const [location, setLocation] = useState('');
  const [tone, setTone] = useState('Profissional Equilibrado');
  const [duration, setDuration] = useState('30s');
  const [characters, setCharacters] = useState('');
  const [mandatoryPhrase, setMandatoryPhrase] = useState('');
  
  const [generatedResult, setGeneratedResult] = useState<any>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (appState === 'generating') {
      interval = setInterval(() => {
        setPhraseIndex((prev) => (prev + 1) % loadingPhrases.length);
      }, 1800);
    }
    return () => clearInterval(interval);
  }, [appState]);

  const handleGenerate = async () => {
    if (!niche || !offer) {
      alert("Por favor, preencha o Produto e a Oferta antes de gerar.");
      return;
    }

    setAppState('generating');
    
    try {
      // 🚀 NOVA URL DE PRODUÇÃO ATUALIZADA AQUI:
      const response = await fetch('https://webhook.chamainside.com/webhook/aura-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ niche, offer, location, tone, duration, characters, mandatoryPhrase })
      });

      if (!response.ok) throw new Error('Falha na comunicação');
      const data = await response.json();
      setGeneratedResult(data);
      setAppState('success'); 
    } catch (error) {
      console.error(error);
      alert("Houve uma falha. Tente novamente.");
      setAppState('idle');
    }
  };

  const handleCopy = (data: any) => {
    // FORMATO DE SAÍDA EXATO DO PROMPT ORIGINAL PARA WHATSAPP
    const text = `
🎬 ROTEIRO AURA: ${data.gancho_type}

1️⃣ (A) ABERTURA
🎥: ${data.content.a.visual}
🗣️: "${data.content.a.audio}"

2️⃣ (U) UNIVERSO
🎥: ${data.content.u.visual}
🗣️: "${data.content.u.audio}"

3️⃣ (R) RETENÇÃO
🎥: ${data.content.r.visual}
🗣️: "${data.content.r.audio}"

4️⃣ (A) AÇÃO
🎥: ${data.content.a_final.visual}
🗣️: "${data.content.a_final.audio}"

Encerramento:
Gerado por AURA AI
    `.trim();

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setAppState('idle');
    setGeneratedResult(null);
  };

  return (
    <div className="relative min-h-screen bg-black text-slate-200 selection:bg-fuchsia-500/30 selection:text-fuchsia-200 font-sans overflow-hidden flex flex-col">
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-tr from-violet-600/20 via-fuchsia-600/20 to-orange-500/10 blur-[120px] rounded-full pointer-events-none z-0"></div>

      <nav className="relative z-40 w-full border-b border-white/[0.08] backdrop-blur-2xl bg-black/50">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="text-xl font-semibold tracking-tight text-white flex items-center gap-1 cursor-pointer" onClick={handleReset}>
            AURA<span className="text-fuchsia-500">.AI</span>
          </div>
          <div className="flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="/historico" className="hover:text-white transition-colors duration-200">Histórico</a>
            <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-violet-500 to-orange-500 flex items-center justify-center text-white text-xs font-bold ring-2 ring-black">EL</div>
          </div>
        </div>
      </nav>

      <main className="relative z-10 flex-1 w-full px-6 flex flex-col justify-center max-w-4xl mx-auto py-12">
        <AnimatePresence mode="wait">
          
          {appState === 'idle' && (
            <motion.div key="form" variants={containerVariants} initial="hidden" animate="show" exit={{ opacity: 0, y: -20, filter: "blur(10px)" }} className="w-full max-w-3xl mx-auto flex flex-col gap-10">
              <header className="text-center space-y-4">
                <h1 className="text-5xl md:text-6xl font-bold tracking-tighter text-white">Laboratório de <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-500 to-orange-500">Retenção Viral.</span></h1>
                <p className="text-slate-400 text-lg font-light max-w-xl mx-auto">Crie roteiros de alta conversão em menos de 1 minuto.</p>
              </header>

              <div className="relative group">
                <div className="absolute -inset-[1px] bg-gradient-to-r from-violet-600 via-fuchsia-600 to-orange-600 rounded-3xl opacity-30 blur-[2px]"></div>
                <div className="relative bg-[#050505] rounded-3xl p-8 md:p-10 flex flex-col gap-8 ring-1 ring-white/10 shadow-2xl">
                  <div className="space-y-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-slate-300">Produto ou Negócio</label>
                      <input value={niche} onChange={(e) => setNiche(e.target.value)} type="text" placeholder="Ex: Barbearia" className="w-full h-14 bg-[#0A0A0A] border border-white/10 rounded-xl px-4 text-white outline-none focus:ring-2 focus:ring-fuchsia-500/50" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-slate-300">Oferta</label>
                      <textarea value={offer} onChange={(e) => setOffer(e.target.value)} rows={3} placeholder="Ex: Assinatura mensal de corte e barba..." className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl p-4 text-white outline-none focus:ring-2 focus:ring-fuchsia-500/50 resize-none" />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-slate-300">Tom da Persona</label>
                        <select value={tone} onChange={(e) => setTone(e.target.value)} className="h-12 bg-[#0A0A0A] border border-white/10 rounded-xl px-4 text-white outline-none text-sm cursor-pointer">
                          <option>Mentor Estratégico (Firme, direto)</option>
                          <option>Profissional Equilibrado (Didático, seguro)</option>
                          <option>Popular / Varejo (Simples, cotidiano)</option>
                        </select>
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-slate-300">Duração Alvo</label>
                        <select value={duration} onChange={(e) => setDuration(e.target.value)} className="h-12 bg-[#0A0A0A] border border-white/10 rounded-xl px-4 text-white outline-none text-sm cursor-pointer">
                          <option value="30s">30s (~75 palavras)</option>
                          <option value="45s">45s (~110 palavras)</option>
                          <option value="60s">60s (~150 palavras)</option>
                          <option value="90s">90s (~210 palavras)</option>
                        </select>
                      </div>
                    </div>

                    <button onClick={() => setShowAdvanced(!showAdvanced)} className="text-sm text-slate-500 hover:text-fuchsia-400 text-left w-max">Ajustes Avançados & Direção</button>
                    <AnimatePresence>
                        {showAdvanced && (
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1, marginTop: 16 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <input value={location} onChange={(e) => setLocation(e.target.value)} type="text" placeholder="Cidade (Ex: Goianinha)" className="w-full h-12 bg-[#0A0A0A] border border-white/10 rounded-xl px-4 text-white outline-none text-sm" />
                              <input value={characters} onChange={(e) => setCharacters(e.target.value)} type="text" placeholder="Personagens (Ex: Locutor, ou Mãe e Filha)" className="w-full h-12 bg-[#0A0A0A] border border-white/10 rounded-xl px-4 text-white outline-none text-sm" />
                            </div>
                            <input value={mandatoryPhrase} onChange={(e) => setMandatoryPhrase(e.target.value)} type="text" placeholder="Frase Obrigatória no final (Opcional)" className="w-full h-12 bg-[#0A0A0A] border border-white/10 rounded-xl px-4 text-white outline-none text-sm" />
                          </motion.div>
                        )}
                    </AnimatePresence>
                  </div>
                  <button onClick={handleGenerate} className="group/btn relative w-full h-14 rounded-xl font-semibold text-white overflow-hidden shadow-[0_0_20px_rgba(217,70,239,0.15)] mt-2">
                    <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-orange-500 opacity-90 group-hover:opacity-100 transition-opacity"></div>
                    <span className="relative flex items-center justify-center gap-2">Aplicar Copy<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg></span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* TELA 2: LOADING IMERSIVO */}
          {appState === 'generating' && (
             <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#050505]/80 backdrop-blur-2xl rounded-3xl">
               <div className="relative w-24 h-24 flex items-center justify-center mb-8">
                 <div className="absolute inset-0 rounded-full border-t-2 border-fuchsia-500 animate-spin"></div>
                 <div className="absolute inset-2 rounded-full border-r-2 border-orange-500 animate-[spin_2s_linear_infinite_reverse]"></div>
                 <div className="absolute inset-0 bg-gradient-to-tr from-violet-600 to-fuchsia-600 rounded-full opacity-20 animate-pulse"></div>
               </div>
               <AnimatePresence mode="wait">
                 <motion.h2 
                   key={loadingPhrases[phraseIndex]} 
                   initial={{ opacity: 0, y: 10 }} 
                   animate={{ opacity: 1, y: 0 }} 
                   exit={{ opacity: 0, y: -10 }} 
                   className="text-xl md:text-2xl font-semibold tracking-tight text-white text-center font-sans"
                 >
                   {loadingPhrases[phraseIndex]}
                 </motion.h2>
               </AnimatePresence>
             </motion.div>
          )}

          {appState === 'success' && generatedResult && (() => {
            const finalData = generatedResult;
            return (
              <motion.div key="result" variants={containerVariants} initial="hidden" animate="show" className="w-full flex flex-col gap-8">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-fuchsia-500 text-sm font-bold uppercase tracking-widest mb-1">Copy Validada</div>
                    <h2 className="text-3xl font-bold text-white tracking-tight">{finalData.gancho_type}</h2>
                  </div>
                  <button onClick={handleReset} className="px-4 py-2 rounded-lg border border-white/10 hover:bg-white/5 transition-colors text-sm font-medium">← Novo Roteiro</button>
                </div>

                <div className="flex flex-col gap-4">
                  {[
                    { id: 'A', name: 'Atenção', data: finalData.content.a, color: 'text-orange-500', bg: 'bg-orange-500/10' },
                    { id: 'U', name: 'Universo', data: finalData.content.u, color: 'text-fuchsia-500', bg: 'bg-fuchsia-500/10' },
                    { id: 'R', name: 'Retenção', data: finalData.content.r, color: 'text-violet-400', bg: 'bg-violet-400/10' },
                    { id: 'A', name: 'Ação', data: finalData.content.a_final, color: 'text-cyan-400', bg: 'bg-cyan-400/10' },
                  ].map((row, idx) => (
                    <div key={idx} className="flex flex-col md:grid md:grid-cols-12 gap-4 md:gap-6 bg-[#080808] border border-white/5 p-5 md:p-6 rounded-2xl hover:bg-[#0c0c0c] transition-colors">
                      <div className="col-span-1"><div className={`w-10 h-10 rounded-xl ${row.bg} ${row.color} flex items-center justify-center font-black text-lg`}>{row.id}</div></div>
                      <div className="col-span-5"><div className="text-xs uppercase text-slate-600 font-bold mb-2">Visual</div><p className="text-slate-400 text-sm leading-relaxed">{row.data?.visual || "..."}</p></div>
                      <div className="col-span-6"><div className="text-xs uppercase text-slate-600 font-bold mb-2">Áudio</div><p className="text-white text-base md:text-lg font-medium leading-relaxed">"{row.data?.audio || "..."}"</p></div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-4 mt-4">
                  <button onClick={() => handleCopy(finalData)} className={`flex-1 font-bold h-14 rounded-xl transition-all ${copied ? 'bg-green-500 text-white' : 'bg-white text-black hover:bg-slate-200'}`}>
                    {copied ? 'Copiado para WhatsApp!' : 'Copiar Roteiro'}
                  </button>
                  <button onClick={() => window.location.href = '/historico'} className="flex-1 bg-[#111] border border-white/10 text-white font-bold h-14 rounded-xl hover:bg-[#1a1a1a]">
                    Salvar e Editar (Laboratório)
                  </button>
                </div>
              </motion.div>
            );
          })()}
        </AnimatePresence>
      </main>
    </div>
  );
}