"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);

  // Aqui no futuro você fará o handleLogin com o Supabase
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulação temporária: ao clicar em entrar, vai para o gerador
    window.location.href = '/gerador';
  };

  return (
    <div className="relative min-h-screen bg-black text-slate-200 font-sans flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 via-black to-orange-500/10 z-0"></div>

      <a href="/" className="absolute top-8 left-8 text-xl font-semibold tracking-tight text-white flex items-center gap-1 z-40">
        AURA<span className="text-fuchsia-500">.AI</span>
      </a>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="absolute -inset-[1px] bg-gradient-to-r from-violet-600/40 via-fuchsia-600/40 to-orange-500/40 rounded-3xl opacity-50 blur-[2px]"></div>
        
        <div className="relative bg-[#050505] border border-white/10 rounded-3xl p-8 shadow-2xl">
          
          <div className="flex bg-white/5 p-1 rounded-xl mb-8 border border-white/5">
            <button 
              onClick={() => setIsLogin(true)} 
              className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${isLogin ? 'bg-white text-black shadow-md' : 'text-slate-400 hover:text-white'}`}
            >
              Entrar
            </button>
            <button 
              onClick={() => setIsLogin(false)} 
              className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${!isLogin ? 'bg-white text-black shadow-md' : 'text-slate-400 hover:text-white'}`}
            >
              Criar Conta
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.form 
              key={isLogin ? 'login' : 'register'}
              initial={{ opacity: 0, x: isLogin ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: isLogin ? 20 : -20 }}
              transition={{ duration: 0.2 }}
              onSubmit={handleSubmit}
              className="flex flex-col gap-5"
            >
              <div className="text-center mb-2">
                <h2 className="text-2xl font-bold text-white">{isLogin ? 'Bem-vindo de volta' : 'Comece a criar roteiros'}</h2>
                <p className="text-slate-500 text-sm mt-1">{isLogin ? 'Insira seus dados para acessar o laboratório.' : 'Preencha seus dados para criar sua conta.'}</p>
              </div>

              {!isLogin && (
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Nome</label>
                  <input type="text" required className="w-full h-12 bg-[#0A0A0A] border border-white/10 rounded-xl px-4 text-white outline-none focus:border-fuchsia-500/50 transition-colors" placeholder="Seu nome" />
                </div>
              )}

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">E-mail</label>
                <input type="email" required className="w-full h-12 bg-[#0A0A0A] border border-white/10 rounded-xl px-4 text-white outline-none focus:border-fuchsia-500/50 transition-colors" placeholder="seu@email.com" />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-end">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Senha</label>
                  {isLogin && <a href="#" className="text-[10px] text-fuchsia-400 hover:text-fuchsia-300 font-bold">Esqueceu a senha?</a>}
                </div>
                <input type="password" required className="w-full h-12 bg-[#0A0A0A] border border-white/10 rounded-xl px-4 text-white outline-none focus:border-fuchsia-500/50 transition-colors" placeholder="••••••••" />
              </div>

              <button type="submit" className="w-full mt-2 py-4 bg-gradient-to-r from-violet-600 hover:from-violet-500 to-fuchsia-600 hover:to-fuchsia-500 text-white font-bold text-sm rounded-xl transition-all shadow-[0_0_20px_rgba(217,70,239,0.2)]">
                {isLogin ? 'Acessar Ferramenta' : 'Criar Conta e Continuar'}
              </button>
            </motion.form>
          </AnimatePresence>

        </div>
      </motion.div>
    </div>
  );
}