import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { toast } from 'react-hot-toast';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [cpf, setCpf] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        toast.success('Acesso autorizado!');
        navigate('/perfil');
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
              cpf: cpf,
            }
          }
        });
        if (error) throw error;
        toast.success('Conta criada! Verifique seu email.');
        setIsLogin(true);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/perfil`
        }
      });
      if (error) throw error;
    } catch (error) {
      toast.error(error.message);
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col flex-1 md:flex-row min-h-screen">
      {/* Left — Hero Image */}
      <div
        className="hidden md:flex md:w-7/12 relative items-end p-12 bg-[var(--color-ink)]"
        style={{
          backgroundImage: `url(https://images.unsplash.com/photo-1500048993953-d23a436266cf?w=1200&q=80)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="relative z-10">
          <h2 className="text-white text-5xl leading-none mb-3 uppercase font-bebas italic tracking-wider">
            SISTEMA DE<br />ACESSO<br />OPERACIONAL
          </h2>
          <p className="text-white/60 text-[10px] font-bold uppercase tracking-[0.2em]">
            Equipamentos de Performance para Força de Elite.
          </p>
        </div>
      </div>

      {/* Right — Auth Form */}
      <div className="flex-1 bg-white flex items-center justify-center p-8 md:p-16">
        <div className="w-full max-w-sm">
          <h1 className="text-4xl text-[var(--color-ink)] mb-1 uppercase font-bebas italic">{isLogin ? 'Login' : 'Cadastro'}</h1>
          <p className="text-[var(--color-muted)] text-[10px] font-bold uppercase tracking-widest mb-10">
            {isLogin ? 'Insira suas credenciais' : 'Preencha os dados do operador'}
          </p>

          <form onSubmit={handleAuth} className="space-y-4">
            {!isLogin && (
              <>
                <div>
                  <label className="block text-[9px] font-bold uppercase tracking-widest text-[var(--color-muted)] mb-1.5">Nome Completo</label>
                  <input
                    type="text" value={fullName} onChange={e => setFullName(e.target.value)} required
                    className="w-full border border-[var(--color-border)] bg-white px-4 py-3 text-sm font-medium text-[var(--color-ink)] outline-none focus:border-[var(--color-ink)] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-bold uppercase tracking-widest text-[var(--color-muted)] mb-1.5">CPF (Obrigatório para NF)</label>
                  <input
                    type="text" value={cpf} onChange={e => setCpf(e.target.value)} required
                    placeholder="000.000.000-00"
                    className="w-full border border-[var(--color-border)] bg-white px-4 py-3 text-sm font-medium text-[var(--color-ink)] outline-none focus:border-[var(--color-ink)] transition-colors"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-[9px] font-bold uppercase tracking-widest text-[var(--color-muted)] mb-1.5">Email Operacional</label>
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)} required
                className="w-full border border-[var(--color-border)] bg-white px-4 py-3 text-sm font-medium text-[var(--color-ink)] outline-none focus:border-[var(--color-ink)] transition-colors"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-[9px] font-bold uppercase tracking-widest text-[var(--color-muted)]">Chave de Acesso</label>
                {isLogin && <button type="button" className="text-[9px] font-bold uppercase tracking-widest text-[var(--color-cta)] hover:underline shadow-none">Esqueceu?</button>}
              </div>
              <input
                type="password" value={password} onChange={e => setPassword(e.target.value)} required
                className="w-full border border-[var(--color-border)] bg-white px-4 py-3 text-sm font-medium text-[var(--color-ink)] outline-none focus:border-[var(--color-ink)] transition-colors"
              />
            </div>

            <button
              type="submit" disabled={loading}
              className="w-full bg-[var(--color-cta)] text-white py-4 font-bold uppercase tracking-widest text-[11px] hover:bg-[var(--color-cta-hover)] transition-all transform active:scale-95 disabled:bg-gray-300 shadow-xl shadow-[var(--color-cta)]/10"
            >
              {loading ? 'Processando...' : (isLogin ? 'Entrar no Sistema' : 'Finalizar Cadastro')}
            </button>
          </form>

          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-[var(--color-border)]" />
            <span className="text-[9px] font-bold uppercase tracking-widest text-[var(--color-muted)]">ou</span>
            <div className="flex-1 h-px bg-[var(--color-border)]" />
          </div>

          <div className="space-y-3">
            <button
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 border border-[var(--color-border)] text-[var(--color-ink)] py-3.5 font-bold uppercase tracking-widest text-[11px] hover:bg-gray-50 transition-colors shadow-sm"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Entrar com Google
            </button>

            <button
              onClick={() => setIsLogin(!isLogin)}
              className="w-full border border-[var(--color-border)] text-[var(--color-ink)] py-3.5 font-bold uppercase tracking-widest text-[11px] hover:border-[var(--color-ink)] transition-colors"
            >
              {isLogin ? 'Criar Nova Identidade' : 'Já possuo Acesso'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
