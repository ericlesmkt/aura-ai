"use client";

import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { motion, AnimatePresence } from 'framer-motion';

type ScriptContent = {
  a: { visual: string; audio: string };
  u: { visual: string; audio: string };
  r: { visual: string; audio: string };
  a_final: { visual: string; audio: string };
};

type ScriptRecord = {
  id: string;
  gancho_type: string;
  content: ScriptContent;
  is_viral: boolean;
  created_at: string;
};

const blockStyles = {
  a: { color: 'text-orange-500', bg: 'bg-orange-500/10', borderFocus: 'focus:border-orange-500/50', label: 'Atenção' },
  u: { color: 'text-fuchsia-500', bg: 'bg-fuchsia-500/10', borderFocus: 'focus:border-fuchsia-500/50', label: 'Universo' },
  r: { color: 'text-violet-400', bg: 'bg-violet-400/10', borderFocus: 'focus:border-violet-500/50', label: 'Retenção' },
  a_final: { color: 'text-cyan-400', bg: 'bg-cyan-400/10', borderFocus: 'focus:border-cyan-500/50', label: 'Ação' }
};

export default function HistoricoAura() {
  const [scripts, setScripts] = useState<ScriptRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingScript, setEditingScript] = useState<ScriptRecord | null>(null);

  // Estados de Autenticação e Usuário
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [userInitials, setUserInitials] = useState('..');
  const [userId, setUserId] = useState<string | null>(null);

  // 1️⃣ CADEADO DE SEGURANÇA: Verifica se está logado ao carregar
  useEffect(() => {
    const checkAuthAndFetch = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        window.location.href = '/login'; // Chuta pra fora!
        return;
      }
      
      setUserId(session.user.id);

      // Puxa o nome para o Avatar
      const { data: profile } = await supabase.from('profiles').select('name').eq('user_id', session.user.id).single();
      if (profile && profile.name) {
        setUserInitials(profile.name.substring(0, 2).toUpperCase());
      } else {
        setUserInitials(session.user.email?.substring(0, 2).toUpperCase() || 'AI');
      }
      
      setLoadingAuth(false);
      // Depois de confirmar quem é o usuário, busca OS ROTEIROS DELE
      fetchScripts(session.user.id);
    };
    
    checkAuthAndFetch();
  }, []);

  const fetchScripts = async (currentUserId: string) => {
    setLoading(true);
    const { data, error } = await supabase
      .from('scripts')
      .select('id, gancho_type, content, is_viral, created_at')
      .eq('profile_id', currentUserId)
      .order('created_at', { ascending: false });

    if (!error && data) {
      const formattedData = data.map(item => {
        let parsedContent = item.content;
        let recoveredGancho = item.gancho_type;
        
        if (typeof parsedContent === 'string') {
          try { parsedContent = JSON.parse(parsedContent); } catch (e) { console.log("Erro ao converter", e); }
        }

        if (parsedContent && parsedContent.content) {
          if (parsedContent.gancho_type) {
            recoveredGancho = parsedContent.gancho_type;
          }
          parsedContent = parsedContent.content;
        }

        if (!parsedContent || !parsedContent.a) {
          parsedContent = {
            a: { visual: '⚠️ Erro Visual: Roteiro antigo/incompatível', audio: '⚠️ Erro Áudio: Estrutura incompatível com o sistema atual.' },
            u: { visual: '', audio: '' },
            r: { visual: '', audio: '' },
            a_final: { visual: '', audio: '' }
          };
        }

        return { 
          ...item, 
          gancho_type: recoveredGancho || "Roteiro sem título",
          content: parsedContent 
        };
      });
      
      setScripts(formattedData);
    }
    setLoading(false);
  };

  const handleContentChange = (step: keyof ScriptContent, type: 'visual' | 'audio', value: string) => {
    if (!editingScript) return;
    setEditingScript({
      ...editingScript,
      content: {
        ...editingScript.content,
        [step]: { ...editingScript.content[step], [type]: value }
      }
    });
  };

  const saveScript = async () => {
    if (!editingScript || !userId) return;
    const { error } = await supabase.from('scripts').update({
        gancho_type: editingScript.gancho_type,
        content: editingScript.content,
        is_viral: editingScript.is_viral
    }).eq('id', editingScript.id);

    if (error) alert("Erro: " + error.message);
    else {
      setEditingScript(null);
      fetchScripts(userId);
    }
  };

  const deleteScript = async (id: string) => {
    if (!window.confirm("Certeza que deseja deletar esse roteiro?")) return;
    if (!userId) return;
    
    const { error } = await supabase.from('scripts').delete().eq('id', id);
    if (!error) {
      setEditingScript(null);
      fetchScripts(userId);
    }
  };

  // ==========================================
  // 💀 SKELETON LOADING (HISTÓRICO)
  // ==========================================
  if (loadingAuth) {
    return (
      <div className="relative min-h-screen bg-black overflow-hidden flex flex-col">
        {/* Glow */}
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-tr from-violet-600/10 via-fuchsia-600/10 to-orange-500/5 blur-[120px] rounded-full pointer-events-none z-0"></div>

        {/* Skeleton Navbar */}
        <nav className="relative z-40 w-full border-b border-white/5 bg-black/50">
          <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
            <div className="w-24 h-6 bg-white/5 rounded-md animate-pulse"></div>
            <div className="flex items-center gap-6 md:gap-8">
              <div className="w-16 h-4 bg-white/5 rounded flex-shrink-0 animate-pulse hidden md:block"></div>
              <div className="w-20 h-4 bg-white/5 rounded flex-shrink-0 animate-pulse"></div>
              <div className="h-8 w-8 rounded-full bg-white/10 flex-shrink-0 animate-pulse"></div>
            </div>
          </div>
        </nav>

        {/* Skeleton Principal */}
        <main className="relative z-10 flex-1 w-full px-6 flex flex-col max-w-6xl mx-auto py-10">
          {/* Header Skeleton */}
          <header className="mb-10 flex flex-col items-center md:items-start">
            <div className="w-64 md:w-96 h-10 md:h-12 bg-white/5 rounded-xl animate-pulse mb-3"></div>
            <div className="w-48 md:w-72 h-4 bg-white/5 rounded-md animate-pulse"></div>
          </header>

          <div className="w-full flex flex-col md:flex-row gap-8 items-start">
            {/* Coluna Esquerda: Lista de Roteiros */}
            <div className="w-full md:w-1/3 flex flex-col gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-[#080808] border border-white/5 p-5 rounded-2xl">
                  <div className="flex justify-between items-center mb-3">
                    <div className="w-16 h-5 bg-white/5 rounded-md animate-pulse"></div>
                    <div className="w-12 h-3 bg-white/5 rounded-md animate-pulse"></div>
                  </div>
                  <div className="w-full h-4 bg-white/5 rounded-md animate-pulse mb-2"></div>
                  <div className="w-3/4 h-4 bg-white/5 rounded-md animate-pulse"></div>
                </div>
              ))}
            </div>

            {/* Coluna Direita: Editor/Empty State */}
            <div className="w-full md:w-2/3">
              <div className="flex flex-col items-center justify-center h-full min-h-[500px] border border-white/5 border-dashed rounded-3xl bg-[#050505]">
                <div className="w-16 h-16 rounded-full bg-white/5 animate-pulse mb-4"></div>
                <div className="w-48 h-5 bg-white/5 rounded-md animate-pulse mb-2"></div>
                <div className="w-64 h-4 bg-white/5 rounded-md animate-pulse"></div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // ==========================================
  // RENDERIZAÇÃO REAL DO HISTÓRICO
  // ==========================================
  return (
    <div className="relative min-h-screen bg-black text-slate-200 selection:bg-fuchsia-500/30 selection:text-fuchsia-200 font-sans overflow-hidden flex flex-col">
      
      {/* GLOW DE FUNDO */}
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-tr from-violet-600/20 via-fuchsia-600/20 to-orange-500/10 blur-[120px] rounded-full pointer-events-none z-0"></div>

      {/* NAVEGAÇÃO UNIFICADA E PADRONIZADA */}
      <nav className="relative z-40 w-full border-b border-white/[0.08] backdrop-blur-2xl bg-black/50">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="text-xl font-semibold tracking-tight text-white flex items-center gap-1 cursor-pointer" onClick={() => window.location.href = '/gerador'}>
            AURA<span className="text-fuchsia-500">.AI</span>
          </div>
          <div className="flex items-center gap-6 md:gap-8 text-sm font-medium text-slate-400">
            <a href="/gerador" className="hover:text-white transition-colors duration-200 hidden md:block">Gerador</a>
            <span className="text-white font-bold cursor-default">Histórico</span>
            
            {/* AVATAR COM LINK PARA CONTA */}
            <a href="/conta" className="h-8 w-8 rounded-full bg-gradient-to-tr from-violet-500 to-orange-500 flex items-center justify-center text-white text-xs font-bold ring-2 ring-black hover:scale-105 transition-transform shadow-[0_0_15px_rgba(236,72,153,0.3)] overflow-hidden">
              {userInitials}
            </a>
          </div>
        </div>
      </nav>

      {/* ÁREA PRINCIPAL */}
      <main className="relative z-10 flex-1 w-full px-6 flex flex-col max-w-6xl mx-auto py-10">
        
        <header className="mb-10 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter text-white">
            Curadoria da <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-500 to-orange-500">IA.</span>
          </h1>
          <p className="text-slate-400 text-lg font-light mt-2">Edite roteiros gravados, promova a virais ou descarte testes.</p>
        </header>

        <div className="w-full flex flex-col md:flex-row gap-8 items-start">
          
          {/* LISTA DE ROTEIROS (ESQUERDA) */}
          <div className={`w-full md:w-1/3 flex flex-col gap-4 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar ${editingScript ? 'hidden md:flex' : 'flex'}`}>
            {loading ? (
              <div className="flex justify-center py-10">
                 <div className="w-8 h-8 rounded-full border-t-2 border-fuchsia-500 animate-spin"></div>
              </div>
            ) : scripts.length === 0 ? (
              <div className="text-slate-500 text-sm bg-[#0A0A0A] border border-white/5 p-6 rounded-2xl text-center">Nenhum roteiro encontrado.</div>
            ) : (
              scripts.map((s) => (
                <div 
                  key={s.id} onClick={() => setEditingScript(s)}
                  className={`group relative p-5 rounded-2xl cursor-pointer transition-all duration-300 ${editingScript?.id === s.id ? 'bg-[#0A0A0A] border border-fuchsia-500/50 shadow-[0_0_20px_rgba(217,70,239,0.15)]' : 'bg-[#080808] border border-white/5 hover:bg-[#0c0c0c] hover:border-white/10'}`}
                >
                  <div className="flex justify-between items-center mb-3">
                    <span className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-md tracking-wider ${s.is_viral ? 'bg-gradient-to-r from-orange-500/20 to-fuchsia-500/20 text-orange-400 border border-orange-500/20' : 'bg-slate-800/50 text-slate-400'}`}>
                      {s.is_viral ? '🔥 VIRAL RAG' : 'Bruto'}
                    </span>
                    <span className="text-[10px] font-medium text-slate-600">{new Date(s.created_at).toLocaleDateString()}</span>
                  </div>
                  <h3 className="text-white font-semibold text-sm leading-snug line-clamp-2">{s.gancho_type || "Roteiro sem título"}</h3>
                </div>
              ))
            )}
          </div>

          {/* EDITOR (DIREITA) */}
          <div className="w-full md:w-2/3">
            <AnimatePresence mode="wait">
              {editingScript ? (
                <motion.div 
                  key="editor" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="relative group"
                >
                  {/* GLOW DO CARD DE EDIÇÃO */}
                  <div className="absolute -inset-[1px] bg-gradient-to-r from-violet-600 via-fuchsia-600 to-orange-600 rounded-3xl opacity-20 blur-[2px] pointer-events-none"></div>
                  
                  <div className="relative bg-[#050505] border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl flex flex-col gap-6">
                    
                    {/* TÍTULO E TOGGLE VIRAL */}
                    <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center border-b border-white/5 pb-6">
                      <div className="w-full">
                        <label className="text-[10px] text-slate-500 font-bold uppercase tracking-widest ml-1">Gancho / Título</label>
                        <input 
                          value={editingScript.gancho_type} 
                          onChange={(e) => setEditingScript({...editingScript, gancho_type: e.target.value})}
                          className="bg-transparent text-2xl md:text-3xl font-bold text-white outline-none w-full border-b border-transparent focus:border-fuchsia-500/50 transition-colors py-1 mt-1 placeholder:text-slate-700" 
                          placeholder="Digite um título impactante..."
                        />
                      </div>
                      
                      <button 
                        onClick={() => setEditingScript({...editingScript, is_viral: !editingScript.is_viral})}
                        className={`relative overflow-hidden px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-300 flex-shrink-0 border ${editingScript.is_viral ? 'bg-orange-500/10 border-orange-500/50 text-orange-400 shadow-[0_0_20px_rgba(249,115,22,0.2)]' : 'bg-[#0A0A0A] border-white/10 text-slate-400 hover:bg-white/5'}`}
                      >
                        {editingScript.is_viral && <span className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-fuchsia-500/20 blur-md"></span>}
                        <span className="relative z-10">{editingScript.is_viral ? '🔥 Roteiro Viral' : 'Tornar Viral'}</span>
                      </button>
                    </div>

                    {/* BLOCOS A-U-R-A */}
                    <div className="flex flex-col gap-5">
                      {(['a', 'u', 'r', 'a_final'] as const).map((step) => {
                        const style = blockStyles[step];
                        return (
                          <div key={step} className="bg-[#0A0A0A] border border-white/5 p-5 md:p-6 rounded-2xl flex flex-col gap-4 focus-within:border-white/20 transition-colors group/block">
                            <div className="flex items-center gap-3">
                              <div className={`w-8 h-8 rounded-lg ${style.bg} ${style.color} flex items-center justify-center font-black text-sm ring-1 ring-white/5`}>
                                {step === 'a_final' ? 'A' : step.toUpperCase()}
                              </div>
                              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{style.label}</span>
                            </div>
                            
                            <div className="space-y-1">
                              <span className="text-[10px] text-slate-600 font-bold uppercase tracking-wider ml-1">🎥 Visual</span>
                              <textarea 
                                value={editingScript.content[step]?.visual || ""} 
                                onChange={(e) => handleContentChange(step, 'visual', e.target.value)}
                                className="w-full bg-[#111] rounded-lg p-3 text-slate-400 text-sm outline-none resize-none border border-transparent focus:border-white/10 transition-colors"
                                rows={2} placeholder="Descreva a cena visual..."
                              />
                            </div>
                            <div className="space-y-1">
                              <span className={`text-[10px] ${style.color} font-bold uppercase tracking-wider ml-1 opacity-80`}>🗣️ Áudio</span>
                              <textarea 
                                value={editingScript.content[step]?.audio || ""} 
                                onChange={(e) => handleContentChange(step, 'audio', e.target.value)}
                                className={`w-full bg-[#111] rounded-lg p-3 text-white font-medium text-base outline-none resize-none border border-transparent ${style.borderFocus} transition-colors`}
                                rows={3} placeholder="Escreva a fala exata..."
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* BOTÕES DE AÇÃO */}
                    <div className="mt-4 flex gap-4">
                      <button onClick={() => deleteScript(editingScript.id)} className="px-5 md:px-8 py-4 rounded-xl border border-red-500/20 bg-red-500/5 text-red-500 font-bold text-sm hover:bg-red-500/10 hover:border-red-500/30 transition-all">
                        Deletar
                      </button>
                      <button onClick={saveScript} className="flex-1 relative group/btn bg-white text-black font-bold text-sm rounded-xl overflow-hidden hover:scale-[1.01] transition-transform shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                        <div className="absolute inset-0 bg-gradient-to-r from-slate-200 to-white opacity-0 group-hover/btn:opacity-100 transition-opacity"></div>
                        <span className="relative z-10">Salvar Curadoria</span>
                      </button>
                    </div>

                  </div>
                </motion.div>
              ) : (
                <div className="hidden md:flex flex-col items-center justify-center h-full min-h-[500px] border border-white/5 border-dashed rounded-3xl bg-[#050505]">
                  <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 text-slate-500">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                  </div>
                  <p className="text-slate-400 font-medium">Selecione um roteiro na lista</p>
                  <p className="text-slate-600 text-sm mt-1">Para ajustar palavras ou promover ao RAG.</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* ESTILOS DE SCROLL BAR */}
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #222; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #444; }
      `}} />
    </div>
  );
}