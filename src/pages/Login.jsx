import React, { useState } from 'react';
import { Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const isEmailAdmin = e.target.email.value.includes('admin');
    if(isEmailAdmin) {
       navigate('/admin');
    } else {
       navigate('/');
    }
  };

  return (
    <div className="bg-superficie min-h-[calc(100vh-80px)] flex flex-1 items-center justify-center p-4 py-16">
      <div className="w-full max-w-md bg-white p-8 rounded-sm shadow-sm border border-gray-200">
         <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-militar rounded-full flex items-center justify-center text-white mb-4 shadow-md">
               <Shield size={32} />
            </div>
            <h1 className="text-2xl font-black text-gray-800 uppercase tracking-wider text-center">Identificação <br/>Militar</h1>
         </div>

         <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
               <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1 tracking-wider">Nome Completo</label>
                  <input required type="text" className="w-full border border-gray-300 bg-gray-50 px-4 py-3 rounded-sm focus:outline-none focus:border-militar focus:bg-white transition-colors" placeholder="Ex: SGT. Silva" />
               </div>
            )}
            <div>
               <label className="block text-xs font-bold text-gray-500 uppercase mb-1 tracking-wider">Email (Base de Acesso)</label>
               <input name="email" required type="email" className="w-full border border-gray-300 bg-gray-50 px-4 py-3 rounded-sm focus:outline-none focus:border-militar focus:bg-white transition-colors" placeholder="seunome@base.com (use admin para painel)" />
            </div>
            <div>
               <label className="block text-xs font-bold text-gray-500 uppercase mb-1 tracking-wider">Senha (Código de Acesso)</label>
               <input required type="password" className="w-full border border-gray-300 bg-gray-50 px-4 py-3 rounded-sm focus:outline-none focus:border-militar focus:bg-white transition-colors" placeholder="••••••••" />
            </div>

            <button type="submit" className="w-full bg-militar text-white font-black py-4 mt-6 rounded-sm hover:bg-[#2c3a26] transition-colors uppercase tracking-wider shadow-md">
               {isLogin ? 'Confirmar Acesso' : 'Alistar-se'}
            </button>
         </form>

         <div className="mt-8 text-center border-t border-gray-100 pt-6">
            <button onClick={() => setIsLogin(!isLogin)} className="text-xs font-bold text-gray-500 hover:text-escarlate transition-colors uppercase tracking-wider">
               {isLogin ? 'Não tem acesso? Aliste-se agora.' : 'Já é combatente? Acesse.'}
            </button>
         </div>
      </div>
    </div>
  );
};

export default Login;
