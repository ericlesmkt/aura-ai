"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function ContaAssinante() {
  // Estados simulados do Perfil
  const [profile, setProfile] = useState({ 
    name: 'Éricles Lima', 
    email: 'ericles@chamalabs.com', 
    whatsapp: '(84) 99999-9999',
    address: 'Rua Principal, 123 - Centro',
    city: 'Goianinha - RN', 
    niche: 'Marketing / SaaS' 
  });
  
  // Estados da Senha e Segurança
  const [currentPassword, setCurrentPassword] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Estado do Saldo
  const [credits, setCredits] = useState(0);

  return (
    <div className="relative min-h-screen bg-black text-slate-200 font-sans overflow-hidden flex flex-col">
      {/* GLOW DE FUNDO */}
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-tr from-violet-600/20 via-fuchsia-600/20 to-orange-500/10 blur-[120px] rounded-full pointer-events-none z-0"></div>

      {/* NAVEGAÇÃO */}
      <nav className="relative z-40 w-full border-b border-white/[0.08] backdrop-blur-2xl bg-black/50">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="text-xl font-semibold tracking-tight text-white flex items-center gap-1 cursor-pointer" onClick={() => window.location.href = '/'}>
            AURA<span className="text-fuchsia-500">.AI</span>
          </div>
          <div className="flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="/" className="hover:text-white transition-colors">Gerador</a>
            <a href="/historico" className="hover:text-white transition-colors">Histórico</a>
            <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-violet-500 to-orange-500 flex items-center justify-center text-white text-xs font-bold ring-2 ring-black shadow-[0_0_15px_rgba(236,72,153,0.3)]">EL</div>
          </div>
        </div>
      </nav>

      <main className="relative z-10 flex-1 w-full px-6 flex flex-col max-w-6xl mx-auto py-12">
        <header className="mb-10 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter text-white">Configurações da <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-500 to-orange-500">Conta.</span></h1>
          <p className="text-slate-400 text-lg font-light mt-2">Gerencie seu perfil, saldo de roteiros e segurança.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LADO ESQUERDO: DADOS E SEGURANÇA (COLUNA 7) */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            
            {/* CARTÃO 1: DADOS DO PERFIL */}
            <div className="relative group">
              <div className="absolute -inset-[1px] bg-gradient-to-r from-violet-600/30 to-fuchsia-600/30 rounded-3xl opacity-50 blur-[2px]"></div>
              <div className="relative bg-[#050505] border border-white/10 rounded-3xl p-8 shadow-2xl flex flex-col gap-6">
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <h2 className="text-xl font-bold text-white">Dados do Perfil</h2>
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-widest bg-white/5 px-3 py-1 rounded-full">Informações Básicas</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Nome Completo</label>
                    <input value={profile.name} onChange={(e) => setProfile({...profile, name: e.target.value})} className="w-full h-12 bg-[#0A0A0A] border border-white/10 rounded-xl px-4 text-white outline-none focus:border-fuchsia-500/50 transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">E-mail de Acesso</label>
                    <input disabled value={profile.email} className="w-full h-12 bg-[#111] border border-white/5 rounded-xl px-4 text-slate-500 outline-none cursor-not-allowed" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">WhatsApp</label>
                    <input value={profile.whatsapp} onChange={(e) => setProfile({...profile, whatsapp: e.target.value})} className="w-full h-12 bg-[#0A0A0A] border border-white/10 rounded-xl px-4 text-white outline-none focus:border-fuchsia-500/50 transition-colors" placeholder="(00) 00000-0000" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Nicho Padrão</label>
                    <input value={profile.niche} onChange={(e) => setProfile({...profile, niche: e.target.value})} className="w-full h-12 bg-[#0A0A0A] border border-white/10 rounded-xl px-4 text-white outline-none focus:border-fuchsia-500/50 transition-colors" placeholder="Ex: Barbearia" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Endereço Completo</label>
                    <input value={profile.address} onChange={(e) => setProfile({...profile, address: e.target.value})} className="w-full h-12 bg-[#0A0A0A] border border-white/10 rounded-xl px-4 text-white outline-none focus:border-fuchsia-500/50 transition-colors" placeholder="Rua, Número, Bairro" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Cidade / Estado</label>
                    <input value={profile.city} onChange={(e) => setProfile({...profile, city: e.target.value})} className="w-full h-12 bg-[#0A0A0A] border border-white/10 rounded-xl px-4 text-white outline-none focus:border-fuchsia-500/50 transition-colors" placeholder="Ex: Goianinha - RN" />
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-white/5 flex justify-end">
                  <button className="px-6 py-3 bg-white text-black font-bold text-sm rounded-xl hover:bg-slate-200 transition-colors">Salvar Perfil</button>
                </div>
              </div>
            </div>

            {/* CARTÃO 2: SEGURANÇA E SENHA */}
            <div className="bg-[#050505] border border-white/10 rounded-3xl p-8 shadow-2xl flex flex-col gap-6">
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <h2 className="text-xl font-bold text-white">Segurança</h2>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest bg-white/5 px-3 py-1 rounded-full">Acesso</span>
              </div>

              <div className="flex flex-col gap-5">
                {/* SENHA ATUAL (A BARREIRA DE SEGURANÇA) */}
                <div className="space-y-2 md:w-1/2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Senha Atual</label>
                  <input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} className="w-full h-12 bg-[#0A0A0A] border border-white/10 rounded-xl px-4 text-white outline-none focus:border-orange-500/50 transition-colors" placeholder="••••••••" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-white/5">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Nova Senha</label>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full h-12 bg-[#0A0A0A] border border-white/10 rounded-xl px-4 text-white outline-none focus:border-orange-500/50 transition-colors" placeholder="Mínimo 6 caracteres" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Confirmar Nova Senha</label>
                    <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className={`w-full h-12 bg-[#0A0A0A] border rounded-xl px-4 text-white outline-none transition-colors ${password && confirmPassword && password !== confirmPassword ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-orange-500/50'}`} placeholder="Repita a nova senha" />
                    {password && confirmPassword && password !== confirmPassword && (
                      <p className="text-[10px] text-red-400 font-medium ml-1 mt-1">As senhas não coincidem.</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-2 pt-4 border-t border-white/5 flex justify-end items-center gap-4">
                <button 
                  disabled={!currentPassword || !password || password !== confirmPassword || password.length < 6}
                  className="px-6 py-3 bg-white/5 border border-white/10 text-white hover:bg-white/10 font-bold text-sm rounded-xl transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  Atualizar Senha
                </button>
              </div>
            </div>

          </div>

          {/* LADO DIREITO: CARTEIRA E PLANOS (COLUNA 5) */}
          <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-8">
            
            {/* SALDO ATUAL */}
            <div className="bg-[#050505] border border-white/10 rounded-3xl p-6 shadow-2xl flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Saldo de Roteiros</p>
                <div className="flex items-baseline gap-2">
                  <span className={`text-4xl font-black ${credits > 0 ? 'text-white' : 'text-red-500'}`}>{credits}</span>
                  <span className="text-slate-400 font-medium">disponíveis</span>
                </div>
              </div>
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                <svg className="w-6 h-6 text-fuchsia-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
            </div>

            {/* OPÇÕES DE RECARGA */}
            <div className="flex flex-col gap-4">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest ml-2">Adicionar Créditos</h3>
              
              {/* OPÇÃO 1: PASSE DIÁRIO */}
              <div className="relative group cursor-pointer hover:scale-[1.02] transition-transform">
                <div className="absolute -inset-[1px] bg-gradient-to-r from-orange-500/20 to-fuchsia-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative bg-[#0A0A0A] border border-white/5 hover:border-white/20 rounded-2xl p-6 flex flex-col gap-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="px-2 py-1 bg-slate-800 text-slate-300 text-[10px] font-bold uppercase rounded-md mb-2 inline-block">Teste Agora</span>
                      <h4 className="text-xl font-bold text-white">Passe Diário</h4>
                      <p className="text-sm text-slate-400 mt-1">+3 Roteiros de Alta Retenção</p>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl font-bold text-white">R$ 4,99</span>
                    </div>
                  </div>
                  <button className="w-full py-3 bg-white/10 hover:bg-white/20 text-white font-bold text-sm rounded-xl transition-colors border border-white/5">
                    Comprar via PIX
                  </button>
                </div>
              </div>

              {/* OPÇÃO 2: ASSINATURA PRO */}
              <div className="relative group cursor-pointer hover:scale-[1.02] transition-transform">
                <div className="absolute -inset-[1px] bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-2xl opacity-70 blur-[2px] group-hover:opacity-100 transition-opacity"></div>
                <div className="relative bg-[#050505] rounded-2xl p-6 flex flex-col gap-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="px-2 py-1 bg-gradient-to-r from-fuchsia-500/20 to-orange-500/20 text-fuchsia-400 border border-fuchsia-500/20 text-[10px] font-bold uppercase rounded-md mb-2 inline-block shadow-[0_0_10px_rgba(217,70,239,0.2)]">Mais Popular</span>
                      <h4 className="text-xl font-bold text-white">AURA Pro</h4>
                      <p className="text-sm text-slate-400 mt-1">+50 Roteiros todo mês</p>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl font-bold text-white">R$ 39,90</span>
                      <span className="block text-xs text-slate-500">/mês</span>
                    </div>
                  </div>
                  <button className="w-full py-3 bg-gradient-to-r from-violet-600 hover:from-violet-500 to-fuchsia-600 hover:to-fuchsia-500 text-white font-bold text-sm rounded-xl transition-all shadow-[0_0_20px_rgba(217,70,239,0.3)]">
                    Assinar Plano Pro
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>
      </main>
    </div>
  );
}