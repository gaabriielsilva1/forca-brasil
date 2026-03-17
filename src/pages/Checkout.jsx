import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import {
  ShieldCheck, Truck, User, MapPin, CheckCircle2,
  ArrowRight, ArrowLeft, Lock, AlertCircle, ExternalLink,
  AlertTriangle, CreditCard, Smartphone
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

// --- Schemas de validação por etapa ---
const step1Schema = z.object({
  email: z.string().email('E-mail operacional inválido'),
  nome: z.string().min(3, 'Nome muito curto para identificação'),
  cpf: z.string().min(14, 'CPF incompleto (000.000.000-00)'),
  telefone: z.string().min(14, 'Telefone incompleto'),
});

const step2Schema = z.object({
  cep: z.string().min(9, 'CEP incompleto'),
  endereco: z.string().min(5, 'Logradouro obrigatório'),
  numero: z.string().min(1, 'Nº obrigatório'),
  bairro: z.string().min(2, 'Bairro obrigatório'),
  cidade: z.string().min(2, 'Cidade obrigatória'),
  estado: z.string().length(2, 'UF deve ter 2 caracteres'),
});

// --- Opções de pagamento externo ---
const PAYMENT_OPTIONS = [
  {
    id: 'mercadopago',
    name: 'Mercado Pago',
    description: 'Cartão, Pix, boleto e parcelamento em até 12x',
    icon: '🔵',
    badge: 'Recomendado',
    badgeColor: '#3483fa',
  },
  {
    id: 'pix',
    name: 'Pix Direto',
    description: 'Pagamento instantâneo com 5% de desconto',
    icon: '⚡',
    badge: '-5%',
    badgeColor: '#00b15c',
  },
];

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useShop();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [selectedPayment, setSelectedPayment] = useState('mercadopago');
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [formDataStore, setFormDataStore] = useState({});

  const currentSchema = step === 1 ? step1Schema : step2Schema;

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(currentSchema),
    mode: 'onChange',
  });

  // --- Máscaras ---
  const applyMask = (name, maskFn) => (e) => {
    const masked = maskFn(e.target.value);
    setValue(name, masked, { shouldValidate: true });
  };

  const maskCPF = (v) =>
    v.replace(/\D/g, '').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})/, '$1-$2').replace(/(-\d{2})\d+?$/, '$1');
  const maskPhone = (v) =>
    v.replace(/\D/g, '').replace(/(\d{2})(\d)/, '($1) $2').replace(/(\d{5})(\d)/, '$1-$2').replace(/(-\d{4})\d+?$/, '$1');
  const maskCEP = (v) =>
    v.replace(/\D/g, '').replace(/(\d{5})(\d)/, '$1-$2').replace(/(-\d{3})\d+?$/, '$1');

  const onStep1Next = (data) => {
    setFormDataStore((prev) => ({ ...prev, ...data }));
    setStep(2);
    window.scrollTo(0, 0);
  };

  const onStep2Next = (data) => {
    setFormDataStore((prev) => ({ ...prev, ...data }));
    setStep(3);
    window.scrollTo(0, 0);
  };

  // --- Lógica de checkout redirecionado ---
  const handleExternalCheckout = () => {
    setIsRedirecting(true);

    // Monta o resumo do pedido para o link de WhatsApp de fallback
    const orderSummary = cartItems
      .map((item) => `  • ${item.quantity}x ${item.name}${item.size ? ` (${item.size})` : ''} - R$ ${(item.price * item.quantity).toFixed(2)}`)
      .join('\n');

    const total =
      selectedPayment === 'pix'
        ? (cartTotal * 0.95).toFixed(2)
        : cartTotal.toFixed(2);

    const customerData = formDataStore;

    // Simula a criação de preferência de pagamento (em produção: chamada ao backend/Edge Function)
    // que retorna um URL do Mercado Pago / links de Pix
    toast.loading('Gerando link de pagamento seguro...', { id: 'checkout' });

    setTimeout(() => {
      toast.dismiss('checkout');

      if (selectedPayment === 'pix') {
        // Em produção: redirecionar para QR Code Pix gerado via API
        toast.success('Link Pix gerado! Redirecionando...', { icon: '⚡' });
        // Aqui seria: window.location.href = pixUrl;
        // Para demo, vamos para a tela de sucesso:
        setStep(4);
        clearCart();
      } else {
        // Em produção: window.location.href = mercadoPagoPreferenceUrl;
        toast.success('Redirecionando para o Mercado Pago...', { icon: '🔐' });
        setStep(4);
        clearCart();
      }

      setIsRedirecting(false);
    }, 2000);
  };

  // --- Itens controlados no carrinho ---
  const hasControlledItems = cartItems.some((item) => item.isControlled);
  const pixTotal = (cartTotal * 0.95).toFixed(2);

  if (cartItems.length === 0 && step < 4) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-20 text-center bg-superficie">
        <h1 className="text-3xl font-black text-gray-800 uppercase mb-4">Inventário Vazio</h1>
        <Link
          to="/catalogo"
          className="bg-militar text-white px-8 py-3 font-bold uppercase hover:bg-black transition-colors"
        >
          Voltar para a Base
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-superficie flex-1 py-12">
      <div className="max-w-4xl mx-auto px-4">

        {/* Progress Steps */}
        {step < 4 && (
          <div className="flex justify-between mb-12 relative px-4">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -translate-y-1/2 z-0"></div>
            {[
              { s: 1, label: 'Identificação', icon: User },
              { s: 2, label: 'Entrega', icon: MapPin },
              { s: 3, label: 'Pagamento', icon: CreditCard },
            ].map((item) => (
              <div key={item.s} className="relative z-10 flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-black transition-all ${
                    step >= item.s ? 'bg-militar text-white scale-110' : 'bg-white text-gray-300 border-2 border-gray-100'
                  }`}
                >
                  {step > item.s ? <CheckCircle2 size={20} /> : <item.icon size={18} />}
                </div>
                <span
                  className={`text-[9px] uppercase font-black tracking-widest mt-2 ${
                    step >= item.s ? 'text-militar' : 'text-gray-400'
                  }`}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Aviso PCE global */}
        {hasControlledItems && step < 4 && (
          <div className="mb-6 bg-amber-50 border-l-4 border-amber-500 p-4 flex gap-3 items-start">
            <AlertTriangle className="text-amber-500 shrink-0 mt-0.5" size={18} />
            <div>
              <h4 className="text-amber-800 font-black text-[10px] uppercase tracking-widest">
                Atenção: Produtos Controlados (PCE) no seu pedido
              </h4>
              <p className="text-amber-700 text-[10px] font-bold mt-1 leading-relaxed">
                Após a confirmação do pagamento, nossa equipe entrará em contato para validação de
                documentação (RG/Funcional). Itens controlados não são entregues sem esta verificação.
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8">

            {/* STEP 1: Identificação */}
            {step === 1 && (
              <form onSubmit={handleSubmit(onStep1Next)}>
                <div className="bg-white p-8 border border-gray-100 shadow-sm">
                  <div className="flex items-center gap-2 mb-8">
                    <User className="text-militar" size={24} />
                    <h2 className="text-xl font-black uppercase tracking-tighter">Identificação do Operador</h2>
                  </div>
                  <div className="space-y-6">
                    <Field label="E-mail" error={errors.email}>
                      <input
                        {...register('email')}
                        type="email"
                        placeholder="seu@email.com"
                        className={inputClass(errors.email)}
                        autoComplete="email"
                      />
                    </Field>
                    <Field label="Nome Completo" error={errors.nome}>
                      <input
                        {...register('nome')}
                        placeholder="GABRIEL SILVA"
                        className={`${inputClass(errors.nome)} uppercase`}
                        autoComplete="name"
                      />
                    </Field>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Field label="CPF" error={errors.cpf}>
                        <input
                          {...register('cpf')}
                          onChange={applyMask('cpf', maskCPF)}
                          placeholder="000.000.000-00"
                          className={inputClass(errors.cpf)}
                          inputMode="numeric"
                        />
                      </Field>
                      <Field label="Telefone (WhatsApp)" error={errors.telefone}>
                        <input
                          {...register('telefone')}
                          onChange={applyMask('telefone', maskPhone)}
                          placeholder="(00) 00000-0000"
                          className={inputClass(errors.telefone)}
                          inputMode="tel"
                        />
                      </Field>
                    </div>
                  </div>
                  <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mt-6">
                    * Usaremos o WhatsApp para confirmação do pedido e validação PCE se aplicável.
                  </p>
                  <NextButton label="Continuar para Entrega" />
                </div>
              </form>
            )}

            {/* STEP 2: Endereço */}
            {step === 2 && (
              <form onSubmit={handleSubmit(onStep2Next)}>
                <div className="bg-white p-8 border border-gray-100 shadow-sm">
                  <div className="flex items-center gap-2 mb-8">
                    <MapPin className="text-militar" size={24} />
                    <h2 className="text-xl font-black uppercase tracking-tighter">Coordenadas de Entrega</h2>
                  </div>
                  <div className="space-y-6">
                    <Field label="CEP" error={errors.cep}>
                      <input
                        {...register('cep')}
                        onChange={applyMask('cep', maskCEP)}
                        placeholder="00000-000"
                        className={inputClass(errors.cep)}
                        inputMode="numeric"
                      />
                    </Field>
                    <Field label="Logradouro" error={errors.endereco}>
                      <input
                        {...register('endereco')}
                        placeholder="RUA, AVENIDA..."
                        className={`${inputClass(errors.endereco)} uppercase`}
                      />
                    </Field>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      <Field label="Número" error={errors.numero}>
                        <input {...register('numero')} className={inputClass(errors.numero)} />
                      </Field>
                      <div className="col-span-1 md:col-span-3">
                        <Field label="Bairro" error={errors.bairro}>
                          <input
                            {...register('bairro')}
                            className={`${inputClass(errors.bairro)} uppercase`}
                          />
                        </Field>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                      <Field label="Cidade" error={errors.cidade}>
                        <input
                          {...register('cidade')}
                          className={`${inputClass(errors.cidade)} uppercase`}
                        />
                      </Field>
                      <Field label="Estado (UF)" error={errors.estado}>
                        <input
                          {...register('estado')}
                          placeholder="SC"
                          className={`${inputClass(errors.estado)} uppercase`}
                          maxLength={2}
                        />
                      </Field>
                    </div>
                  </div>
                  <div className="flex gap-4 mt-10">
                    <BackButton onClick={() => setStep(1)} />
                    <NextButton label="Próximo: Escolher Pagamento" />
                  </div>
                </div>
              </form>
            )}

            {/* STEP 3: Método de Pagamento */}
            {step === 3 && (
              <div className="bg-white p-8 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <Lock className="text-militar" size={24} />
                  <h2 className="text-xl font-black uppercase tracking-tighter">Forma de Pagamento</h2>
                </div>
                <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mb-8">
                  Você será redirecionado para o ambiente seguro do gateway para inserir seus dados.
                </p>

                {/* Security Badge */}
                <div className="mb-8 p-4 bg-green-50 border border-green-200 flex items-center gap-3">
                  <ShieldCheck className="text-green-600 shrink-0" size={20} />
                  <span className="text-[10px] font-black uppercase text-green-700 tracking-widest">
                    Seus dados de pagamento são protegidos pelo gateway — não os armazenamos.
                  </span>
                </div>

                {/* Payment Options */}
                <div className="space-y-4 mb-8">
                  {PAYMENT_OPTIONS.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedPayment(option.id)}
                      className={`w-full flex items-center gap-4 p-5 border-2 text-left transition-all ${
                        selectedPayment === option.id
                          ? 'border-militar bg-militar/5'
                          : 'border-gray-100 hover:border-gray-200 bg-white'
                      }`}
                    >
                      <span className="text-3xl">{option.icon}</span>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-black text-gray-900 uppercase text-sm">{option.name}</span>
                          <span
                            className="text-[9px] font-black text-white px-2 py-0.5 uppercase tracking-widest"
                            style={{ backgroundColor: option.badgeColor }}
                          >
                            {option.badge}
                          </span>
                        </div>
                        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wide">
                          {option.description}
                        </p>
                      </div>
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                          selectedPayment === option.id
                            ? 'border-militar bg-militar'
                            : 'border-gray-300'
                        }`}
                      >
                        {selectedPayment === option.id && (
                          <div className="w-2 h-2 rounded-full bg-white" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>

                {/* Pix Discount Notice */}
                {selectedPayment === 'pix' && (
                  <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-500">
                    <p className="text-[10px] font-black text-green-800 uppercase tracking-widest">
                      🎯 Desconto Pix aplicado: R$ {pixTotal} (economia de R$ {(cartTotal * 0.05).toFixed(2)})
                    </p>
                  </div>
                )}

                <div className="mt-4 p-4 bg-superficie border border-gray-100 text-[9px] font-bold text-gray-400 uppercase tracking-widest leading-relaxed">
                  Ao prosseguir, você concorda com nossos{' '}
                  <Link to="/politicas" className="text-militar hover:underline" target="_blank">
                    Termos de Uso
                  </Link>{' '}
                  e{' '}
                  <Link to="/politicas" className="text-militar hover:underline" target="_blank">
                    Política de Privacidade
                  </Link>.
                </div>

                <div className="flex gap-4 mt-8">
                  <BackButton onClick={() => setStep(2)} />
                  <button
                    type="button"
                    onClick={handleExternalCheckout}
                    disabled={isRedirecting}
                    className="flex-1 bg-militar text-white font-black py-5 uppercase tracking-[0.15em] hover:bg-black transition-all flex items-center justify-center gap-2 shadow-2xl disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isRedirecting ? (
                      <>
                        <span className="animate-spin inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
                        Preparando pagamento...
                      </>
                    ) : (
                      <>
                        Pagar com segurança
                        <ExternalLink size={16} />
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: Confirmação */}
            {step === 4 && (
              <div className="bg-white p-12 text-center border-2 border-militar shadow-2xl">
                <div className="w-24 h-24 bg-militar text-white rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
                  <CheckCircle2 size={48} />
                </div>
                <h2 className="text-4xl font-black text-gray-900 uppercase tracking-tighter mb-4">
                  Missão Iniciada!
                </h2>
                <p className="text-gray-500 font-black uppercase text-xs tracking-widest mb-4 border-b border-gray-100 pb-8">
                  Aguarde a confirmação do pagamento. Você receberá atualizações via WhatsApp.
                </p>
                {hasControlledItems && (
                  <div className="mb-8 p-4 bg-amber-50 border border-amber-300 text-left">
                    <p className="text-amber-800 font-black text-[10px] uppercase tracking-widest">
                      🛡️ Nossa equipe entrará em contato em breve para validar a documentação dos itens controlados (PCE).
                    </p>
                  </div>
                )}
                <button
                  onClick={() => navigate('/')}
                  className="w-full bg-black text-white font-black py-5 uppercase tracking-widest hover:bg-militar transition-all"
                >
                  Voltar para a Base
                </button>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          {step < 4 && (
            <div className="lg:col-span-4 mt-8 lg:mt-0">
              <div className="bg-white p-6 border border-gray-100 sticky top-28">
                <h3 className="text-sm font-black uppercase tracking-widest text-gray-900 mb-6 border-b border-gray-100 pb-4">
                  Resumo do Inventário
                </h3>
                <div className="space-y-4 mb-6 max-h-64 overflow-y-auto pr-2">
                  {cartItems.map((item) => (
                    <div key={item.cartId} className="flex gap-3 items-center">
                      <div className="w-12 h-12 bg-gray-50 border border-gray-100 flex-shrink-0 overflow-hidden">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-[10px] font-black uppercase text-gray-800 truncate">
                          {item.name}
                          {item.isControlled && (
                            <span className="ml-1 text-amber-600">🔒</span>
                          )}
                        </h4>
                        <div className="flex justify-between items-center">
                          <span className="text-[9px] font-bold text-gray-400">
                            {item.quantity}x {item.size && `Tam: ${item.size}`}
                          </span>
                          <span className="text-[10px] font-black text-militar">
                            R$ {(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="space-y-3 pt-4 border-t border-gray-100 font-bold uppercase text-[10px]">
                  <div className="flex justify-between text-gray-400">
                    <span>Subtotal</span>
                    <span>R$ {cartTotal.toFixed(2)}</span>
                  </div>
                  {step === 3 && selectedPayment === 'pix' && (
                    <div className="flex justify-between text-green-600">
                      <span>Desconto Pix (5%)</span>
                      <span>- R$ {(cartTotal * 0.05).toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-900 text-base font-black tracking-tighter pt-2 border-t border-gray-100">
                    <span>Total</span>
                    <span className="text-escarlate">
                      R$ {step === 3 && selectedPayment === 'pix' ? pixTotal : cartTotal.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Trust Badges */}
                <div className="mt-6 pt-4 border-t border-gray-100 space-y-3">
                  <div className="flex items-center gap-2 text-gray-400">
                    <Lock size={12} className="text-green-500" />
                    <span className="text-[9px] font-bold uppercase tracking-wider">Ambiente seguro SSL/HTTPS</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <Truck size={12} className="text-militar" />
                    <span className="text-[9px] font-bold uppercase tracking-wider">Entrega rastreada em todo o Brasil</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <Smartphone size={12} className="text-green-500" />
                    <span className="text-[9px] font-bold uppercase tracking-wider">Atualização do pedido via WhatsApp</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- Subcomponentes ---
const Field = ({ label, error, children }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest block mb-0.5">
      {label}
    </label>
    {children}
    {error && (
      <div className="flex items-center gap-1 text-escarlate animate-in fade-in slide-in-from-left-1">
        <AlertCircle size={10} />
        <span className="text-[9px] font-black uppercase tracking-tighter">{error.message}</span>
      </div>
    )}
  </div>
);

const inputClass = (error) =>
  `w-full h-14 border-2 px-4 outline-none font-bold transition-all ${
    error ? 'border-escarlate bg-escarlate/5' : 'border-gray-100 focus:border-militar'
  }`;

const NextButton = ({ label }) => (
  <button
    type="submit"
    className="w-full bg-escarlate text-white font-black py-5 mt-10 uppercase tracking-widest hover:bg-black transition-all flex items-center justify-center gap-2 shadow-xl active:scale-[0.98]"
  >
    {label} <ArrowRight size={18} />
  </button>
);

const BackButton = ({ onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="w-1/3 border-2 border-gray-100 text-gray-400 font-black py-4 uppercase text-[10px] tracking-widest hover:bg-gray-50 flex items-center justify-center gap-2"
  >
    <ArrowLeft size={14} /> Voltar
  </button>
);

export default Checkout;
