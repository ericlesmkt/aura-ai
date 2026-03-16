"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '@/lib/supabase'; // Importando a nossa conexão

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [isForgotPassword, setIsForgotPassword] = useState(false); // Novo Estado
  
  // Estados do Formulário
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Estados de Feedback da UX
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Verifica se o usuário veio pelo botão "Gerar Roteiro Agora" (aba de registro)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('tab') === 'register') {
      setIsLogin(false);
      setIsForgotPassword(false);
    }
  }, []);

  // Limpa as mensagens de erro ao trocar de aba
  useEffect(() => {
    setErrorMsg('');
    setSuccessMsg('');
    setPassword('');
  }, [isLogin, isForgotPassword]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      if (isLogin) {
        // FLUXO DE LOGIN
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;
        
        // Se deu certo, vai direto pro Gerador
        if (data.session) {
          window.location.href = '/gerador';
        }

      } else {
        // FLUXO DE CADASTRO
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: name, // Salva o nome nos metadados do usuário
            }
          }
        });

        if (error) throw error;

        // Verifica o comportamento do Supabase (se exige confirmação de email ou não)
        if (data.session) {
          window.location.href = '/gerador'; // Já logou automaticamente
        } else {
          setSuccessMsg('Conta criada! Verifique a sua caixa de entrada para confirmar o e-mail.');
          setIsLogin(true); // Volta para a tela de login
        }
      }
    } catch (error: any) {
      console.error(error);
      // Tradução simples dos erros comuns do Supabase
      if (error.message.includes('Invalid login credentials')) {
        setErrorMsg('E-mail ou senha incorretos.');
      } else if (error.message.includes('User already registered')) {
        setErrorMsg('Este e-mail já está cadastrado.');
      } else if (error.message.includes('Password should be at least 6 characters')) {
        setErrorMsg('A senha deve ter pelo menos 6 caracteres.');
      } else {
        setErrorMsg(error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  // NOVA FUNÇÃO: RECUPERAÇÃO DE SENHA
  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');
    
    // Dispara o e-mail do Supabase
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/update-password`, // Para onde ele volta depois de clicar no email
    });

    if (error) {
       setErrorMsg(error.message);
    } else {
       setSuccessMsg("Link de recuperação enviado! Verifique sua caixa de entrada.");
    }
    setLoading(false);
  };

  return (
    <div className="relative min-h-screen bg-black text-slate-200 font-sans flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 via-black to-orange-500/10 z-0"></div>

      <a href="/" className="absolute top-8 left-8 text-xl font-semibold tracking-tight text-white flex items-center gap-1 z-40 hover:scale-105 transition-transform">
        AURA<span className="text-fuchsia-500">.AI</span>
      </a>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="absolute -inset-[1px] bg-gradient-to-r from-violet-600/40 via-fuchsia-600/40 to-orange-500/40 rounded-3xl opacity-50 blur-[2px]"></div>
        
        <div className="relative bg-[#050505] border border-white/10 rounded-3xl p-8 shadow-2xl">
          
          {/* SÓ MOSTRA AS ABAS SE NÃO ESTIVER NA TELA DE RECUPERAÇÃO */}
          {!isForgotPassword && (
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
          )}

          <AnimatePresence mode="wait">
            {isForgotPassword ? (
               // FORMULÁRIO DE RECUPERAÇÃO DE SENHA
               <motion.form 
                key="forgot"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleResetPassword}
                className="flex flex-col gap-5"
               >
                 <div className="text-center mb-2">
                   <h2 className="text-2xl font-bold text-white">Recuperar Senha</h2>
                   <p className="text-slate-500 text-sm mt-1">Enviaremos um link seguro para o seu e-mail.</p>
                 </div>

                 {errorMsg && <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold p-3 rounded-xl text-center">⚠️ {errorMsg}</div>}
                 {successMsg && <div className="bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-bold p-3 rounded-xl text-center">✅ {successMsg}</div>}

                 <div className="space-y-1">
                   <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">E-mail Cadastrado</label>
                   <input 
                     type="email" required 
                     value={email} onChange={(e) => setEmail(e.target.value)}
                     className="w-full h-12 bg-[#0A0A0A] border border-white/10 rounded-xl px-4 text-white outline-none focus:border-orange-500/50 transition-colors" 
                     placeholder="seu@email.com" 
                   />
                 </div>

                 <button 
                   type="submit" disabled={loading}
                   className="w-full mt-2 py-4 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold text-sm rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                 >
                   {loading ? <div className="w-4 h-4 rounded-full border-t-2 border-white animate-spin"></div> : 'Enviar Link de Acesso'}
                 </button>

                 <button 
                   type="button" 
                   onClick={() => setIsForgotPassword(false)}
                   className="text-xs font-bold text-slate-500 hover:text-white transition-colors mt-2"
                 >
                   ← Voltar para o Login
                 </button>
               </motion.form>
            ) : (
              // FORMULÁRIO DE LOGIN/CADASTRO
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

                {/* MENSAGENS DE ERRO E SUCESSO */}
                {errorMsg && <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold p-3 rounded-xl text-center">⚠️ {errorMsg}</div>}
                {successMsg && <div className="bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-bold p-3 rounded-xl text-center">✅ {successMsg}</div>}

                {!isLogin && (
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Nome</label>
                    <input 
                      type="text" required 
                      value={name} onChange={(e) => setName(e.target.value)}
                      className="w-full h-12 bg-[#0A0A0A] border border-white/10 rounded-xl px-4 text-white outline-none focus:border-fuchsia-500/50 transition-colors" 
                      placeholder="Seu nome" 
                    />
                  </div>
                )}

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">E-mail</label>
                  <input 
                    type="email" required 
                    value={email} onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-12 bg-[#0A0A0A] border border-white/10 rounded-xl px-4 text-white outline-none focus:border-fuchsia-500/50 transition-colors" 
                    placeholder="seu@email.com" 
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between items-end">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Senha</label>
                    {isLogin && (
                      <button 
                        type="button" 
                        onClick={() => setIsForgotPassword(true)} 
                        className="text-[10px] text-fuchsia-400 hover:text-fuchsia-300 font-bold transition-colors"
                      >
                        Esqueceu a senha?
                      </button>
                    )}
                  </div>
                  <input 
                    type="password" required 
                    value={password} onChange={(e) => setPassword(e.target.value)}
                    className="w-full h-12 bg-[#0A0A0A] border border-white/10 rounded-xl px-4 text-white outline-none focus:border-fuchsia-500/50 transition-colors" 
                    placeholder="••••••••" 
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full mt-2 py-4 bg-gradient-to-r from-violet-600 hover:from-violet-500 to-fuchsia-600 hover:to-fuchsia-500 text-white font-bold text-sm rounded-xl transition-all shadow-[0_0_20px_rgba(217,70,239,0.2)] disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 rounded-full border-t-2 border-white animate-spin"></div>
                      Processando...
                    </>
                  ) : (
                    isLogin ? 'Acessar Ferramenta' : 'Criar Conta e Continuar'
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>

        </div>
      </motion.div>
    </div>
  );
}