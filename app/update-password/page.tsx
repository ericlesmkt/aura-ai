"use client";
import React, { useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function UpdatePassword() {
  const [newPassword, setNewPassword] = useState('');

  const handleNewPassword = async () => {
    // Como ele clicou no link do e-mail, ele já tem permissão para usar o updateUser
    const { error } = await supabase.auth.updateUser({
      password: newPassword
    });

    if (error) alert("Erro: " + error.message);
    else {
      alert("Senha alterada! Vamos te levar pro login.");
      window.location.href = '/login';
    }
  };

  return (
    // Aqui você pode colocar aquele mesmo layout dark bonitão com apenas 1 input de Nova Senha e o botão handleNewPassword
    <div>...</div>
  );
}