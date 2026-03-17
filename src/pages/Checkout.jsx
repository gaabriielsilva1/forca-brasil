import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { ShieldCheck, Truck, CreditCard, User, MapPin, CheckCircle2, ArrowRight, ArrowLeft, Lock, AlertCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

// Define schemas for each step
const step1Schema = z.object({
  email: z.string().email("E-mail operacional inválido"),
  nome: z.string().min(3, "Nome muito curto para identificação"),
  cpf: z.string().min(14, "CPF incompleto (000.000.000-00)"),
  telefone: z.string().min(14, "Telefone incompleto"),
});

const step2Schema = z.object({
  cep: z.string().min(9, "CEP incompleto"),
  endereco: z.string().min(5, "Logradouro obrigatório"),
  numero: z.string().min(1, "Nº obrigatório"),
  bairro: z.string().min(2, "Bairro obrigatório"),
  cidade: z.string().min(2, "Cidade obrigatória"),
  estado: z.string().length(2, "UF deve ter 2 caracteres"),
});

const step3Schema = z.object({
  numeroCartao: z.string().min(19, "Número de cartão incompleto"),
  nomeCartao: z.string().min(3, "Nome no cartão obrigatório"),
  validade: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Formato MM/YY"),
  cvv: z.string().min(3, "CVV deve ter 3 dígitos"),
});

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useShop();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm({
    resolver: zodResolver(
      step === 1 ? step1Schema : step === 2 ? step2Schema : step3Schema
    ),
    mode: "onChange"
  });

  // Utilitários de Máscara (Triggered on change)
  const applyMask = (name, maskFn) => (e) => {
    const masked = maskFn(e.target.value);
    setValue(name, masked, { shouldValidate: true });
  };

  const maskCPF = (v) => v.replace(/\D/g, '').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})/, '$1-$2').replace(/(-\d{2})\d+?$/, '$1');
  const maskPhone = (v) => v.replace(/\D/g, '').replace(/(\d{2})(\d)/, '($1) $2').replace(/(\d{5})(\d)/, '$1-$2').replace(/(-\d{4})\d+?$/, '$1');
  const maskCEP = (v) => v.replace(/\D/g, '').replace(/(\d{5})(\d)/, '$1-$2').replace(/(-\d{3})\d+?$/, '$1');
  const maskCard = (v) => v.replace(/\D/g, '').replace(/(\d{4})(\d)/, '$1 $2').replace(/(\d{4})(\d)/, '$1 $2').replace(/(\d{4})(\d)/, '$1 $2').replace(/(\d{4})\d+?$/, '$1');
  const maskExpiry = (v) => v.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2').replace(/(\/\d{2})\d+?$/, '$1');

  const onNextStep = (data) => {
    setStep(prev => prev + 1);
    window.scrollTo(0, 0);
  };

  const handleFinish = (data) => {
    setStep(4);
    clearCart();
    toast.success('Missão Cumprida! Ordem processada.', { icon: '🎖️' });
  };

  if (cartItems.length === 0 && step < 4) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-20 text-center bg-superficie">
        <h1 className="text-3xl font-black text-gray-800 uppercase mb-4">Inventário Vazio</h1>
        <Link to="/catalogo" className="bg-militar text-white px-8 py-3 font-bold uppercase hover:bg-black transition-colors">Voltar para a Base</Link>
      </div>
    );
  }

  return (
    <div className="bg-superficie flex-1 py-12">
      <div className="max-w-4xl mx-auto px-4">
        
        {step < 4 && (
          <div className="flex justify-between mb-12 relative px-4">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -translate-y-1/2 z-0"></div>
            {[
              { s: 1, label: 'Identificação', icon: User },
              { s: 2, label: 'Entrega', icon: MapPin },
              { s: 3, label: 'Pagamento', icon: CreditCard },
            ].map((item) => (
              <div key={item.s} className="relative z-10 flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black transition-all ${
                  step >= item.s ? 'bg-militar text-white scale-110' : 'bg-white text-gray-300 border-2 border-gray-100'
                }`}>
                  {step > item.s ? <CheckCircle2 size={20} /> : <item.icon size={18} />}
                </div>
                <span className={`text-[9px] uppercase font-black tracking-widest mt-2 ${step >= item.s ? 'text-militar' : 'text-gray-400'}`}>{item.label}</span>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8">
            <form onSubmit={step === 3 ? handleSubmit(handleFinish) : handleSubmit(onNextStep)}>
              {step === 1 && (
                <div className="bg-white p-8 border border-gray-100 shadow-sm animate-in fade-in slide-in-from-left-4">
                  <div className="flex items-center gap-2 mb-8"><User className="text-militar" size={24} /><h2 className="text-xl font-black uppercase tracking-tighter">Identificação do Operador</h2></div>
                  <div className="space-y-6">
                    <Field label="E-mail" error={errors.email}><input {...register("email")} type="email" placeholder="seu@email.com" className={inputClass(errors.email)} /></Field>
                    <Field label="Nome Completo" error={errors.nome}><input {...register("nome")} placeholder="GABRIEL SILVA" className={`${inputClass(errors.nome)} uppercase`} /></Field>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Field label="CPF" error={errors.cpf}><input {...register("cpf")} onChange={applyMask("cpf", maskCPF)} placeholder="000.000.000-00" className={inputClass(errors.cpf)} /></Field>
                      <Field label="Telefone" error={errors.telefone}><input {...register("telefone")} onChange={applyMask("telefone", maskPhone)} placeholder="(00) 00000-0000" className={inputClass(errors.telefone)} /></Field>
                    </div>
                  </div>
                  <NextButton label="Continuar para Entrega" />
                </div>
              )}

              {step === 2 && (
                <div className="bg-white p-8 border border-gray-100 shadow-sm animate-in fade-in slide-in-from-left-4">
                  <div className="flex items-center gap-2 mb-8"><MapPin className="text-militar" size={24} /><h2 className="text-xl font-black uppercase tracking-tighter">Coordenadas de Entrega</h2></div>
                  <div className="space-y-6">
                    <Field label="CEP" error={errors.cep}><input {...register("cep")} onChange={applyMask("cep", maskCEP)} placeholder="00000-000" className={inputClass(errors.cep)} /></Field>
                    <Field label="Logradouro" error={errors.endereco}><input {...register("endereco")} placeholder="RUA..." className={`${inputClass(errors.endereco)} uppercase`} /></Field>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      <Field label="Número" error={errors.numero}><input {...register("numero")} className={inputClass(errors.numero)} /></Field>
                      <div className="col-span-1 md:col-span-3"><Field label="Bairro" error={errors.bairro}><input {...register("bairro")} className={`${inputClass(errors.bairro)} uppercase`} /></Field></div>
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                      <Field label="Cidade" error={errors.cidade}><input {...register("cidade")} className={`${inputClass(errors.cidade)} uppercase`} /></Field>
                      <Field label="Estado (UF)" error={errors.estado}><input {...register("estado")} placeholder="SC" className={`${inputClass(errors.estado)} uppercase`} maxLength={2} /></Field>
                    </div>
                  </div>
                  <div className="flex gap-4 mt-10">
                    <BackButton onClick={() => setStep(1)} />
                    <NextButton label="Próximo: Pagamento" />
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="bg-white p-8 border border-gray-100 shadow-sm animate-in fade-in slide-in-from-left-4">
                  <div className="flex items-center gap-2 mb-8"><CreditCard className="text-militar" size={24} /><h2 className="text-xl font-black uppercase tracking-tighter">Dados de Pagamento</h2></div>
                  <div className="mb-8 p-4 bg-superficie border-l-4 border-militar flex items-center gap-3"><Lock className="text-militar" size={20} /><span className="text-[10px] font-black uppercase text-gray-600 tracking-widest">Criptografia de nível operacional ativa</span></div>
                  <div className="space-y-6">
                    <Field label="Número do Cartão" error={errors.numeroCartao}><input {...register("numeroCartao")} onChange={applyMask("numeroCartao", maskCard)} placeholder="0000 0000 0000 0000" className={inputClass(errors.numeroCartao)} /></Field>
                    <Field label="Nome no Cartão" error={errors.nomeCartao}><input {...register("nomeCartao")} placeholder="GABRIEL SILVA" className={`${inputClass(errors.nomeCartao)} uppercase`} /></Field>
                    <div className="grid grid-cols-2 gap-6">
                      <Field label="Validade" error={errors.validade}><input {...register("validade")} onChange={applyMask("validade", maskExpiry)} placeholder="MM/YY" className={inputClass(errors.validade)} /></Field>
                      <Field label="CVV" error={errors.cvv}><input {...register("cvv")} placeholder="123" className={inputClass(errors.cvv)} maxLength={3} /></Field>
                    </div>
                  </div>
                  <div className="flex gap-4 mt-10">
                    <BackButton onClick={() => setStep(2)} />
                    <button type="submit" className="flex-1 bg-militar text-white font-black py-5 uppercase tracking-[0.2em] hover:bg-black transition-all flex items-center justify-center gap-2 shadow-2xl">Finalizar Ordem <ShieldCheck size={18} /></button>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="bg-white p-12 text-center border-2 border-militar shadow-2xl animate-in zoom-in">
                  <div className="w-24 h-24 bg-militar text-white rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce"><CheckCircle2 size={48} /></div>
                  <h2 className="text-4xl font-black text-gray-900 uppercase tracking-tighter mb-4">Missão Cumprida!</h2>
                  <p className="text-gray-500 font-black uppercase text-xs tracking-widest mb-8 border-b border-gray-100 pb-8">Sua ordem foi processada com sucesso.</p>
                  <button onClick={() => navigate('/')} className="w-full bg-black text-white font-black py-5 uppercase tracking-widest hover:bg-militar transition-all">Voltar para a Base</button>
                </div>
              )}
            </form>
          </div>

          {step < 4 && (
            <div className="lg:col-span-4 mt-8 lg:mt-0">
              <div className="bg-white p-6 border border-gray-100 sticky top-28">
                <h3 className="text-sm font-black uppercase tracking-widest text-gray-900 mb-6 border-b border-gray-100 pb-4">Resumo do Inventário</h3>
                <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2">
                  {cartItems.map(item => (
                    <div key={item.cartId} className="flex gap-4 items-center">
                      <div className="w-12 h-12 bg-gray-50 border border-gray-100 flex-shrink-0"><img src={item.image} alt={item.name} className="w-full h-full object-contain" /></div>
                      <div className="flex-1 min-w-0"><h4 className="text-[10px] font-black uppercase text-gray-800 truncate">{item.name}</h4><div className="flex justify-between items-center"><span className="text-[9px] font-bold text-gray-400">{item.quantity}x {item.size && `Tam: ${item.size}`}</span><span className="text-[10px] font-black text-militar">R$ {(item.price * item.quantity).toFixed(2)}</span></div></div>
                    </div>
                  ))}
                </div>
                <div className="space-y-3 pt-4 border-t border-gray-100 font-bold uppercase text-[10px]">
                   <div className="flex justify-between text-gray-400"><span>Subtotal</span><span>R$ {cartTotal.toFixed(2)}</span></div>
                   <div className="flex justify-between text-gray-900 text-lg font-black tracking-tighter pt-2"><span>Total Geral</span><span className="text-escarlate">R$ {cartTotal.toFixed(2)}</span></div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Subcomponentes para Limpeza do Código
const Field = ({ label, error, children }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest block mb-0.5">{label}</label>
    {children}
    {error && (
      <div className="flex items-center gap-1 text-escarlate animate-in fade-in slide-in-from-left-1">
        <AlertCircle size={10} />
        <span className="text-[9px] font-black uppercase tracking-tighter">{error.message}</span>
      </div>
    )}
  </div>
);

const inputClass = (error) => `w-full h-14 border-2 px-4 outline-none font-bold transition-all ${error ? 'border-escarlate bg-escarlate/5' : 'border-gray-100 focus:border-militar'}`;
const NextButton = ({ label }) => <button type="submit" className="w-full bg-escarlate text-white font-black py-5 mt-10 uppercase tracking-widest hover:bg-black transition-all flex items-center justify-center gap-2 shadow-xl active:scale-[0.98]">{label} <ArrowRight size={18} /></button>;
const BackButton = ({ onClick }) => <button type="button" onClick={onClick} className="w-1/3 border-2 border-gray-100 text-gray-400 font-black py-4 uppercase text-[10px] tracking-widest hover:bg-gray-50 flex items-center justify-center gap-2"><ArrowLeft size={14} /> Voltar</button>;

export default Checkout;
