"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/supabase';

export default function ContaAssinante() {
  const [loadingData, setLoadingData] = useState(true);
  
  // Estados Reais do Perfil
  const [profile, setProfile] = useState({ 
    name: '', email: '', whatsapp: '', address: '', city: '', niche: '' 
  });
  
  // Estados Reais do SaaS (Assinatura)
  const [saasData, setSaasData] = useState({
    plan_type: 'free',
    used: 0,
    limit: 1,
    available_credits: 0
  });

  // Estados da Senha
  const [currentPassword, setCurrentPassword] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  // O "SEGURANÇA DA PORTA" E BUSCA DE DADOS
  useEffect(() => {
    const checkAuthAndFetchData = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      // Se não tem sessão, CHUTA PRO LOGIN!
      if (!session) {
        window.location.href = '/login';
        return;
      }

      // 1. Busca os dados do Perfil
      const { data: profileData } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', session.user.id)
        .single();

      if (profileData) {
        setProfile({
          name: profileData.name || '',
          email: session.user.email || '',
          whatsapp: profileData.whatsapp || '',
          address: profileData.address || '',
          city: profileData.city || '',
          niche: profileData.niche || ''
        });
      }

      // 2. Busca os dados da Assinatura / Créditos
      const { data: saasAccount } = await supabase
        .from('saas_accounts')
        .select('*')
        .eq('id', session.user.id)
        .single();

      if (saasAccount) {
        setSaasData({
          plan_type: saasAccount.plan_type || 'free',
          used: saasAccount.monthly_scripts_used || 0,
          limit: saasAccount.scripts_limit || 1,
          available_credits: saasAccount.available_credits || 0
        });
      }

      setLoadingData(false);
    };

    checkAuthAndFetchData();
  }, []);

  // SALVAR ALTERAÇÕES DO PERFIL
  const handleSaveProfile = async () => {
    setIsSavingProfile(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { error } = await supabase
      .from('profiles')
      .update({
        name: profile.name,
        whatsapp: profile.whatsapp,
        address: profile.address,
        city: profile.city,
        niche: profile.niche
      })
      .eq('user_id', user.id);

    if (error) alert("Erro ao salvar: " + error.message);
    else alert("Perfil atualizado com sucesso! ✅");
    
    setIsSavingProfile(false);
  };

  const handleUpdatePassword = async () => {
    setIsUpdatingPassword(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user || !user.email) return;

      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: user.email, password: currentPassword,
      });

      if (signInError) {
        alert("A senha atual está incorreta. Tente novamente.");
        setIsUpdatingPassword(false);
        return;
      }

      const { error: updateError } = await supabase.auth.updateUser({ password: password });

      if (updateError) alert("Erro ao atualizar senha: " + updateError.message);
      else {
        alert("Senha atualizada com sucesso! 🔒");
        setCurrentPassword(''); setPassword(''); setConfirmPassword('');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsUpdatingPassword(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = '/login';
  };

  // ==========================================
  // 💀 SKELETON LOADING (CONTA E CONFIGURAÇÕES)
  // ==========================================
  if (loadingData) {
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
              <div className="w-16 h-4 bg-white/5 rounded flex-shrink-0 animate-pulse hidden md:block"></div>
              <div className="h-8 w-8 rounded-full bg-white/10 flex-shrink-0 animate-pulse"></div>
            </div>
          </div>
        </nav>

        <main className="relative z-10 flex-1 w-full px-6 flex flex-col max-w-6xl mx-auto py-12">
          {/* Header Skeleton */}
          <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 text-center md:text-left">
            <div>
              <div className="w-64 md:w-96 h-10 md:h-12 bg-white/5 rounded-xl animate-pulse mb-3"></div>
              <div className="w-48 md:w-72 h-4 bg-white/5 rounded-md animate-pulse"></div>
            </div>
            <div className="w-32 h-10 bg-white/5 rounded-xl animate-pulse self-center md:self-auto"></div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Coluna Esquerda: Formulários */}
            <div className="lg:col-span-7 flex flex-col gap-8">
              {/* Card 1: Perfil */}
              <div className="bg-[#050505] border border-white/5 rounded-3xl p-8">
                <div className="flex justify-between items-center border-b border-white/5 pb-4 mb-6">
                  <div className="w-32 h-6 bg-white/5 rounded-md animate-pulse"></div>
                  <div className="w-24 h-5 bg-white/5 rounded-full animate-pulse"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="w-full h-12 bg-white/5 rounded-xl animate-pulse"></div>
                  <div className="w-full h-12 bg-white/5 rounded-xl animate-pulse"></div>
                  <div className="w-full h-12 bg-white/5 rounded-xl animate-pulse"></div>
                  <div className="w-full h-12 bg-white/5 rounded-xl animate-pulse"></div>
                  <div className="w-full h-12 bg-white/5 rounded-xl animate-pulse md:col-span-2"></div>
                  <div className="w-full h-12 bg-white/5 rounded-xl animate-pulse md:col-span-2"></div>
                </div>
                <div className="mt-4 pt-4 border-t border-white/5 flex justify-end">
                  <div className="w-32 h-10 bg-white/5 rounded-xl animate-pulse"></div>
                </div>
              </div>

              {/* Card 2: Segurança */}
              <div className="bg-[#050505] border border-white/5 rounded-3xl p-8">
                <div className="flex justify-between items-center border-b border-white/5 pb-4 mb-6">
                  <div className="w-24 h-6 bg-white/5 rounded-md animate-pulse"></div>
                  <div className="w-16 h-5 bg-white/5 rounded-full animate-pulse"></div>
                </div>
                <div className="w-full md:w-1/2 h-12 bg-white/5 rounded-xl animate-pulse mb-5"></div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-white/5">
                  <div className="w-full h-12 bg-white/5 rounded-xl animate-pulse"></div>
                  <div className="w-full h-12 bg-white/5 rounded-xl animate-pulse"></div>
                </div>
                <div className="mt-6 pt-4 border-t border-white/5 flex justify-end">
                  <div className="w-36 h-10 bg-white/5 rounded-xl animate-pulse"></div>
                </div>
              </div>
            </div>

            {/* Coluna Direita: Dashboard de Assinatura */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {/* Card Saldo */}
              <div className="bg-[#050505] border border-white/5 rounded-3xl p-6 flex justify-between items-center">
                <div>
                  <div className="w-24 h-3 bg-white/5 rounded-md animate-pulse mb-3"></div>
                  <div className="w-16 h-10 bg-white/5 rounded-md animate-pulse"></div>
                </div>
                <div className="w-12 h-12 rounded-full bg-white/5 animate-pulse"></div>
              </div>
              
              {/* Card Progresso */}
              <div className="bg-[#0A0A0A] border border-white/5 p-5 rounded-2xl">
                <div className="flex justify-between items-center mb-4">
                  <div className="w-32 h-3 bg-white/5 rounded-md animate-pulse"></div>
                  <div className="w-8 h-3 bg-white/5 rounded-md animate-pulse"></div>
                </div>
                <div className="w-full h-2.5 bg-white/5 rounded-full animate-pulse"></div>
              </div>

              {/* Cards Loja */}
              <div className="flex flex-col gap-4 mt-2">
                <div className="w-32 h-4 bg-white/5 rounded-md animate-pulse ml-2 mb-2"></div>
                <div className="bg-[#0A0A0A] border border-white/5 rounded-2xl p-6 h-36 animate-pulse"></div>
                <div className="bg-[#050505] border border-white/5 rounded-2xl p-6 h-36 animate-pulse"></div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // ==========================================
  // RENDERIZAÇÃO REAL DA CONTA
  // ==========================================
  const usagePercent = saasData.limit > 0 ? (saasData.used / saasData.limit) * 100 : 0;
  const isFreePlan = saasData.plan_type === 'free';

  return (
    <div className="relative min-h-screen bg-black text-slate-200 font-sans overflow-hidden flex flex-col">
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-tr from-violet-600/20 via-fuchsia-600/20 to-orange-500/10 blur-[120px] rounded-full pointer-events-none z-0"></div>

      <nav className="relative z-40 w-full border-b border-white/[0.08] backdrop-blur-2xl bg-black/50">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="text-xl font-semibold tracking-tight text-white flex items-center gap-1 cursor-pointer" onClick={() => window.location.href = '/gerador'}>
            AURA<span className="text-fuchsia-500">.AI</span>
          </div>
          <div className="flex items-center gap-6 md:gap-8 text-sm font-medium text-slate-400">
            <a href="/gerador" className="hover:text-white transition-colors duration-200 hidden md:block">Gerador</a>
            <a href="/historico" className="hover:text-white transition-colors duration-200">Histórico</a>
            <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-violet-500 to-orange-500 flex items-center justify-center text-white text-xs font-bold ring-2 ring-fuchsia-500 shadow-[0_0_15px_rgba(217,70,239,0.5)] overflow-hidden cursor-default">
              {profile.name ? profile.name.substring(0,2).toUpperCase() : 'EL'}
            </div>
          </div>
        </div>
      </nav>

      <main className="relative z-10 flex-1 w-full px-6 flex flex-col max-w-6xl mx-auto py-12">
        <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 text-center md:text-left">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter text-white">Configurações da <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-500 to-orange-500">Conta.</span></h1>
            <p className="text-slate-400 text-lg font-light mt-2">Gerencie seu perfil, saldo de roteiros e segurança.</p>
          </div>
          <button onClick={handleLogout} className="px-6 py-2.5 bg-red-500/10 text-red-500 border border-red-500/20 rounded-xl text-sm font-bold hover:bg-red-500/20 transition-colors">
            Sair da Conta
          </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <div className="lg:col-span-7 flex flex-col gap-8">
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
                  <button onClick={handleSaveProfile} disabled={isSavingProfile} className="px-6 py-3 bg-white text-black font-bold text-sm rounded-xl hover:bg-slate-200 transition-colors disabled:opacity-50">
                    {isSavingProfile ? 'Salvando...' : 'Salvar Perfil'}
                  </button>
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
                <div className="space-y-2 md:w-1/2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Senha Atual</label>
                  <input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} className="w-full h-12 bg-[#0A0A0A] border border-white/10 rounded-xl px-4 text-white outline-none focus:border-orange-500/50" placeholder="••••••••" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-white/5">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Nova Senha</label>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full h-12 bg-[#0A0A0A] border border-white/10 rounded-xl px-4 text-white outline-none focus:border-orange-500/50" placeholder="Mínimo 6 caracteres" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Confirmar Nova Senha</label>
                    <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className={`w-full h-12 bg-[#0A0A0A] border rounded-xl px-4 text-white outline-none ${password && confirmPassword && password !== confirmPassword ? 'border-red-500/50' : 'border-white/10'}`} placeholder="Repita a nova senha" />
                  </div>
                </div>
              </div>

              <div className="mt-2 pt-4 border-t border-white/5 flex justify-end">
                <button onClick={handleUpdatePassword} disabled={!currentPassword || !password || password !== confirmPassword || password.length < 6 || isUpdatingPassword} className="px-6 py-3 bg-white/5 border border-white/10 text-white font-bold text-sm rounded-xl disabled:opacity-30">
                  {isUpdatingPassword ? 'Aguarde...' : 'Atualizar Senha'}
                </button>
              </div>
            </div>
          </div>

          {/* LADO DIREITO: CARTEIRA E PLANOS */}
          <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-8">
            
            {/* SALDO ATUAL COM BASE NO BANCO DE DADOS */}
            <div className="bg-[#050505] border border-white/10 rounded-3xl p-6 shadow-2xl flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">
                  Plano: <span className={isFreePlan ? 'text-slate-300' : 'text-fuchsia-400'}>{isFreePlan ? 'Teste Grátis' : 'AURA Pro'}</span>
                </p>
                <div className="flex items-baseline gap-2 mt-2">
                  <span className={`text-4xl font-black ${saasData.used >= saasData.limit && saasData.available_credits === 0 ? 'text-red-500' : 'text-white'}`}>
                    {saasData.limit - saasData.used + saasData.available_credits}
                  </span>
                  <span className="text-slate-400 font-medium">roteiros disponíveis</span>
                </div>
                {saasData.available_credits > 0 && (
                  <p className="text-[10px] text-orange-400 mt-1 font-bold uppercase tracking-wider">+{saasData.available_credits} Créditos Avulsos</p>
                )}
              </div>
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                <svg className="w-6 h-6 text-fuchsia-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
            </div>

            {/* BARRA DE PROGRESSO DO PLANO */}
            <div className="bg-[#0A0A0A] border border-white/5 p-5 rounded-2xl">
              <div className="flex justify-between items-end mb-3">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Uso do Plano Mensal</p>
                <span className="text-white text-xs font-bold">{saasData.used} / {saasData.limit}</span>
              </div>
              <div className="w-full bg-[#111] rounded-full h-2.5 overflow-hidden ring-1 ring-white/5">
                <motion.div initial={{ width: 0 }} animate={{ width: `${usagePercent}%` }} className={`h-2.5 rounded-full ${usagePercent >= 100 ? 'bg-red-500' : 'bg-gradient-to-r from-fuchsia-500 to-orange-500'}`}></motion.div>
              </div>
              {isFreePlan && usagePercent >= 100 && (
                <p className="text-[10px] text-red-400 mt-3 text-center font-bold">Seu limite grátis acabou. Faça o upgrade abaixo.</p>
              )}
            </div>

            {/* OPÇÕES DE RECARGA */}
            <div className="flex flex-col gap-4">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest ml-2">Loja de Créditos</h3>
              
              <div className="relative group cursor-pointer hover:scale-[1.02] transition-transform">
                <div className="absolute -inset-[1px] bg-gradient-to-r from-orange-500/20 to-fuchsia-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative bg-[#0A0A0A] border border-white/5 hover:border-white/20 rounded-2xl p-6 flex flex-col gap-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="px-2 py-1 bg-slate-800 text-slate-300 text-[10px] font-bold uppercase rounded-md mb-2 inline-block">Teste Agora</span>
                      <h4 className="text-xl font-bold text-white">Passe Diário</h4>
                      <p className="text-sm text-slate-400 mt-1">+3 Roteiros Avulsos</p>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl font-bold text-white">R$ 4,99</span>
                    </div>
                  </div>
                  <button className="w-full py-3 bg-white/10 hover:bg-white/20 text-white font-bold text-sm rounded-xl border border-white/5">Comprar via PIX</button>
                </div>
              </div>

              {!isFreePlan ? null : (
                <div className="relative group cursor-pointer hover:scale-[1.02] transition-transform">
                  <div className="absolute -inset-[1px] bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-2xl opacity-70 blur-[2px] group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative bg-[#050505] rounded-2xl p-6 flex flex-col gap-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="px-2 py-1 bg-gradient-to-r from-fuchsia-500/20 to-orange-500/20 text-fuchsia-400 border border-fuchsia-500/20 text-[10px] font-bold uppercase rounded-md mb-2 inline-block">Mais Popular</span>
                        <h4 className="text-xl font-bold text-white">AURA Pro</h4>
                        <p className="text-sm text-slate-400 mt-1">+50 Roteiros / mês</p>
                      </div>
                      <div className="text-right">
                        <span className="text-2xl font-bold text-white">R$ 39,90</span>
                        <span className="block text-xs text-slate-500">/mês</span>
                      </div>
                    </div>
                    <button className="w-full py-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-bold text-sm rounded-xl shadow-[0_0_20px_rgba(217,70,239,0.3)]">Assinar Plano Pro</button>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>
      </main>
    </div>
  );
}