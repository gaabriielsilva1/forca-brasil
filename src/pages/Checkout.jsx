import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { 
  Truck, 
  CreditCard, 
  ShieldCheck, 
  ChevronLeft,
  Package,
  Clock,
  CheckCircle2,
  ArrowRight,
  ShieldIcon as Verified
} from 'lucide-react';

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems: cart, cartTotal, clearCart, profile } = useShop();
  const [step, setStep] = useState(1);
  const [isSuccess, setIsSuccess] = useState(false);

  const defaultAddress = profile?.address?.find(a => a.isDefault);

  const [formData, setFormData] = useState({
    fullName: profile?.full_name || '',
    address: defaultAddress ? `${defaultAddress.street}, ${defaultAddress.number}${defaultAddress.complement ? ' - ' + defaultAddress.complement : ''}` : '',
    city: defaultAddress?.city || '',
    zip: defaultAddress?.zip || ''
  });

  useEffect(() => {
    if (profile) {
      const def = profile.address?.find(a => a.isDefault);
      setFormData({
        fullName: profile.full_name || '',
        address: def ? `${def.street}, ${def.number}${def.complement ? ' - ' + def.complement : ''}` : '',
        city: def?.city || '',
        zip: def?.zip || ''
      });
    }
  }, [profile]);

  const handleCepBlur = async (e) => {
    const cep = e.target.value.replace(/\D/g, '');
    if (cep.length === 8) {
      try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await response.json();
        if (!data.erro) {
          setFormData(prev => ({
            ...prev,
            address: `${data.logradouro}${data.bairro ? ', ' + data.bairro : ''}`,
            city: `${data.localidade} - ${data.uf}`,
            zip: data.cep
          }));
        }
      } catch (error) {
        console.error('Error fetching CEP:', error);
      }
    }
  };

  const subtotal = cartTotal;
  const shipping = 45.00;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleExecutePurchase = () => {
    setIsSuccess(true);
  };

  if (cart.length === 0 && !isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-[var(--color-cream)]">
        <div className="text-center space-y-6 max-w-md">
          <Package className="w-16 h-16 mx-auto text-[var(--color-ink)] opacity-20" />
          <h1 className="font-bebas text-4xl uppercase text-[var(--color-ink)]">Carrinho de Despacho Vazio</h1>
          <p className="font-space text-sm text-[var(--color-ink)] opacity-60 uppercase tracking-widest leading-relaxed text-center">
            Nenhum equipamento foi selecionado para esta missão. Retorne ao arsenal.
          </p>
          <button 
            onClick={() => navigate('/catalogo')}
            className="w-full bg-[var(--color-ink)] text-[var(--color-cream)] border-none py-4 px-8 font-space font-bold text-xs uppercase tracking-[0.2em] hover:bg-[var(--color-cta)] transition-colors"
          >
            Ver Arsenal
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f2ed] pt-24 pb-16 px-6">
      {/* Success Modal Overlay */}
      {isSuccess && (
        <div className="fixed inset-0 z-[100] bg-[var(--color-ink)]/80 flex items-center justify-center p-6 backdrop-blur-sm">
          <div className="bg-[var(--color-cream)] w-full max-w-xl p-1 bg-gradient-to-br from-[var(--color-cta)] to-[var(--color-cta-hover)]">
            <div className="bg-[var(--color-cream)] p-10 flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-[var(--color-sage)] flex items-center justify-center mb-8">
                <CheckCircle2 className="w-12 h-12 text-[var(--color-cream)]" />
              </div>
              <h2 className="font-bebas text-5xl font-black uppercase text-[var(--color-ink)] tracking-tighter mb-4 italic">Missão Concluída</h2>
              <p className="font-space font-bold text-[10px] uppercase tracking-widest text-[var(--color-ink)] opacity-60 mb-10 max-w-xs mx-auto">
                Seu pedido foi autorizado e despachado para o setor de logística.
              </p>
              
              <div className="w-full grid grid-cols-2 gap-px bg-[var(--color-sage)]/20 mb-10 text-left">
                <div className="bg-[var(--color-cream)] p-4 border border-[var(--color-sage)]/10">
                  <span className="block text-[10px] font-bold uppercase opacity-50 mb-1">Identificador da Missão</span>
                  <span className="font-mono text-sm font-bold text-[var(--color-ink)]">BR-{Math.floor(Math.random() * 9000) + 1000}-XQ</span>
                </div>
                <div className="bg-[var(--color-cream)] p-4 border border-[var(--color-sage)]/10">
                  <span className="block text-[10px] font-bold uppercase opacity-50 mb-1">Chegada Estimada</span>
                  <span className="font-mono text-sm font-bold text-[var(--color-ink)]">24 OUT, 2024</span>
                </div>
              </div>

              <div className="flex flex-col w-full gap-3">
                <button 
                  onClick={() => {
                    clearCart();
                    navigate('/');
                  }}
                  className="w-full bg-[var(--color-ink)] text-[var(--color-cream)] py-4 font-space font-bold text-xs uppercase tracking-widest hover:bg-[var(--color-cta)] transition-all transform hover:-translate-y-1"
                >
                  Rastrear Status Operacional
                </button>
                <button 
                   onClick={() => {
                    clearCart();
                    navigate('/');
                  }}
                  className="w-full border-2 border-[var(--color-ink)]/10 py-4 font-space font-bold text-xs uppercase tracking-widest hover:bg-[var(--color-sage)]/10 transition-colors"
                >
                  Retornar ao Arsenal
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Checkout Steps & Forms (Left Column) */}
        <div className="lg:col-span-8 space-y-12">
          {/* Progress Header */}
          <header className="space-y-6">
            <div className="flex items-center gap-4 cursor-pointer group" onClick={() => navigate('/carrinho')}>
              <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span className="font-space font-bold text-xs uppercase tracking-widest text-[var(--color-ink)]">Retornar à Base</span>
            </div>
            <h1 className="font-bebas text-5xl font-black tracking-tight uppercase italic text-[var(--color-ink)]">Protocolo de Checkout</h1>
            
            {/* 3-Step Progress Bar */}
            <div className="flex items-center w-full gap-2">
              <div className="flex-1 space-y-2">
                <div className={`h-1 ${step >= 1 ? 'bg-[var(--color-cta)]' : 'bg-[var(--color-sage)]/20'}`}></div>
                <span className={`font-space text-[10px] font-bold tracking-widest uppercase ${step >= 1 ? 'text-[var(--color-cta)]' : 'opacity-50'}`}>01 Envio</span>
              </div>
              <div className="flex-1 space-y-2">
                <div className={`h-1 ${step >= 2 ? 'bg-[var(--color-cta)]' : 'bg-[var(--color-sage)]/20'}`}></div>
                <span className={`font-space text-[10px] font-bold tracking-widest uppercase ${step >= 2 ? 'text-[var(--color-cta)]' : 'opacity-50'}`}>02 Pagamento</span>
              </div>
              <div className="flex-1 space-y-2">
                <div className={`h-1 ${step >= 3 ? 'bg-[var(--color-cta)]' : 'bg-[var(--color-sage)]/20'}`}></div>
                <span className={`font-space text-[10px] font-bold tracking-widest uppercase ${step >= 3 ? 'text-[var(--color-cta)]' : 'opacity-50'}`}>03 Revisão</span>
              </div>
            </div>
          </header>

          {/* Section 1: Shipping Address */}
          <section className={`bg-[var(--color-cream)] p-8 border-l-4 ${step === 1 ? 'border-[var(--color-cta)]' : 'border-[var(--color-sage)]/20'} shadow-sm border border-[var(--color-ink)]/5`}>
            <div className="flex items-center gap-3 mb-8">
              <Truck className={`w-6 h-6 ${step === 1 ? 'text-[var(--color-cta)]' : 'text-[var(--color-sage)]'}`} />
              <h2 className="font-bebas text-2xl uppercase tracking-wider text-[var(--color-ink)]">Destino de Despacho</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2 flex flex-col space-y-2">
                <label className="font-space text-[10px] font-bold uppercase tracking-widest text-[#111]/60">Nome Completo do Operador</label>
                <input 
                  className="bg-white border-none focus:ring-1 focus:ring-[#8a9a7a] py-4 px-4 font-mono text-sm uppercase outline-none" 
                  type="text" 
                  placeholder="EX: SGT. ALEXANDRE SILVA" 
                  value={formData.fullName}
                  onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                />
              </div>
              <div className="md:col-span-2 flex flex-col space-y-2">
                <label className="font-space text-[10px] font-bold uppercase tracking-widest text-[#111]/60">Endereço de Entrega</label>
                <input 
                  className="bg-white border-none focus:ring-1 focus:ring-[#8a9a7a] py-4 px-4 font-mono text-sm uppercase outline-none" 
                  placeholder="AVENIDA PAULISTA, 1000 - APTO 42" 
                  type="text" 
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                />
              </div>
              <div className="flex flex-col space-y-2">
                <label className="font-space text-[10px] font-bold uppercase tracking-widest text-[#111]/60">Cidade / Setor</label>
                <input 
                  className="bg-white border-none focus:ring-1 focus:ring-[#8a9a7a] py-4 px-4 font-mono text-sm uppercase outline-none" 
                  placeholder="SÃO PAULO" 
                  type="text" 
                  value={formData.city}
                  onChange={(e) => setFormData({...formData, city: e.target.value})}
                />
              </div>
              <div className="flex flex-col space-y-2">
                <label className="font-space text-[10px] font-bold uppercase tracking-widest text-[#111]/60">Código Postal (CEP)</label>
                <input 
                  className="bg-white border-none focus:ring-1 focus:ring-[#8a9a7a] py-4 px-4 font-mono text-sm uppercase outline-none" 
                  placeholder="01310-100" 
                  type="text" 
                  value={formData.zip}
                  onChange={(e) => setFormData({...formData, zip: e.target.value})}
                  onBlur={handleCepBlur}
                />
              </div>
            </div>

            {/* Shipping Methods */}
            <div className="mt-10 space-y-4">
              <h3 className="font-space text-[10px] font-bold uppercase tracking-widest text-[var(--color-ink)]/60">Provedor Logístico</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="relative flex items-center p-4 bg-[var(--color-white)] cursor-pointer border-2 border-transparent transition-all hover:border-[var(--color-sage)]/30">
                  <input defaultChecked className="hidden peer" name="shipping" type="radio" />
                  <div className="peer-checked:bg-[var(--color-cta)] w-2 h-10 absolute left-0 top-0"></div>
                  <div className="flex flex-col ml-2">
                    <span className="font-space font-bold text-sm uppercase text-[var(--color-ink)]">Despacho Padrão</span>
                    <span className="font-space text-[10px] opacity-60 text-[var(--color-ink)]">5-7 Dias Úteis</span>
                  </div>
                  <span className="ml-auto font-bebas text-lg font-bold text-[var(--color-sage)]">GRÁTIS</span>
                </label>
                <label className="relative flex items-center p-4 bg-[var(--color-white)] cursor-pointer border-2 border-transparent transition-all hover:border-[var(--color-cta)]/30">
                  <input className="hidden peer" name="shipping" type="radio" />
                  <div className="peer-checked:bg-[var(--color-cta)] w-2 h-10 absolute left-0 top-0"></div>
                  <div className="flex flex-col ml-2">
                    <span className="font-space font-bold text-sm uppercase text-[var(--color-ink)]">Resposta Rápida (Expresso)</span>
                    <span className="font-space text-[10px] opacity-60 text-[var(--color-ink)]">1-2 Dias Úteis</span>
                  </div>
                  <span className="ml-auto font-bebas text-lg font-bold text-[var(--color-cta)]">R$ 45,00</span>
                </label>
              </div>
            </div>
            
            {step === 1 && (
              <button 
                onClick={() => setStep(2)}
                className="mt-8 bg-[#111] text-[#f5f2ed] py-4 px-12 font-space font-bold text-xs uppercase tracking-[0.2em] flex items-center gap-2 group border-none outline-none"
              >
                Prosseguir para Pagamento <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            )}
          </section>

          {/* Section 2: Payment Method */}
          <section className={`bg-[var(--color-cream)] p-8 border-l-4 ${step === 2 ? 'border-[var(--color-cta)]' : 'border-[var(--color-sage)]/20'} shadow-sm border border-[var(--color-ink)]/5 ${step < 2 ? 'opacity-40 grayscale pointer-events-none' : ''}`}>
            <div className="flex items-center gap-3 mb-8">
              <CreditCard className={`w-6 h-6 ${step === 2 ? 'text-[var(--color-cta)]' : 'text-[var(--color-sage)]'}`} />
              <h2 className="font-bebas text-2xl uppercase tracking-wider text-[var(--color-ink)]">Canal de Pagamento Seguro</h2>
            </div>
            
            <div className="flex gap-4 mb-8 overflow-x-auto no-scrollbar">
              <button className="flex-shrink-0 px-6 py-3 bg-[#111] text-[#f5f2ed] font-space font-bold text-xs uppercase tracking-widest border-none outline-none">Cartão de Crédito</button>
              <button className="flex-shrink-0 px-6 py-3 bg-white border border-[#111]/5 font-space font-bold text-xs uppercase tracking-widest opacity-60 border-none outline-none">Pix (Instantâneo)</button>
              <button className="flex-shrink-0 px-6 py-3 bg-white border border-[#111]/5 font-space font-bold text-xs uppercase tracking-widest opacity-60 border-none outline-none">Boleto Bancário</button>
            </div>

            {/* Card Form */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2 flex flex-col space-y-2">
                <label className="font-space text-[10px] font-bold uppercase tracking-widest text-[#111]/60">Nome no Cartão</label>
                <input className="bg-white border-none focus:ring-1 focus:ring-[#CC1616] py-4 px-4 font-mono text-sm uppercase outline-none" placeholder="NOME COMO IMPRESSO NO CARTÃO" type="text" />
              </div>
              <div className="md:col-span-2 flex flex-col space-y-2">
                <label className="font-space text-[10px] font-bold uppercase tracking-widest text-[#111]/60">Número do Cartão</label>
                <div className="relative">
                  <input className="w-full bg-white border-none focus:ring-1 focus:ring-[#CC1616] py-4 px-4 font-mono text-sm uppercase outline-none" placeholder="**** **** **** 4421" type="text" />
                  <CreditCard className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 opacity-40 text-[#111]" />
                </div>
              </div>
              <div className="flex flex-col space-y-2">
                <label className="font-space text-[10px] font-bold uppercase tracking-widest text-[#111]/60">Data de Expiração</label>
                <input className="bg-white border-none focus:ring-1 focus:ring-[#CC1616] py-4 px-4 font-mono text-sm uppercase outline-none" placeholder="MM/AA" type="text" />
              </div>
              <div className="flex flex-col space-y-2">
                <label className="font-space text-[10px] font-bold uppercase tracking-widest text-[#111]/60">CVC</label>
                <input className="bg-white border-none focus:ring-1 focus:ring-[#CC1616] py-4 px-4 font-mono text-sm uppercase outline-none" placeholder="***" type="password" />
              </div>
            </div>

            <div className="mt-8 flex items-start gap-3 p-4 bg-[#8a9a7a]/10 border border-[#8a9a7a]/20">
              <ShieldCheck className="w-5 h-5 text-[#8a9a7a] mt-0.5" />
              <p className="text-[10px] leading-tight text-[#111]/70 font-bold uppercase tracking-tight text-left">
                Protocolo de encriptação ativo. Seus dados financeiros são protegidos por segurança SSL de 256 bits nível militar.
              </p>
            </div>

            {step === 2 && (
              <button 
                onClick={() => setStep(3)}
                className="mt-8 bg-[#111] text-[#f5f2ed] py-4 px-12 font-space font-bold text-xs uppercase tracking-[0.2em] flex items-center gap-2 group border-none outline-none"
              >
                Revisar Pedido <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            )}
          </section>
        </div>

        {/* Sidebar: Order Summary (Right Column) */}
        <aside className="lg:col-span-4 h-fit sticky top-28 space-y-6">
          <div className="bg-white p-8 border border-[#111]/5 shadow-sm">
            <h3 className="font-bebas text-2xl font-black uppercase tracking-tighter mb-6 border-b border-[#111]/10 pb-4 text-[#111]">Sumário do Manifesto</h3>
            
            {/* Items */}
            <div className="space-y-6 mb-8 max-h-[400px] overflow-y-auto no-scrollbar">
              {cart.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-16 h-16 bg-[#f5f2ed] flex-shrink-0 border border-[#111]/5 p-2">
                    <img alt={item.name} className="w-full h-full object-contain grayscale" src={item.image} />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <span className="font-space font-bold text-[10px] uppercase tracking-widest line-clamp-1 text-[#111]">{item.name}</span>
                    <span className="font-mono text-[10px] opacity-60 text-[#111]">QTD: {item.quantity.toString().padStart(2, '0')}</span>
                    <span className="font-bebas text-lg font-bold text-[#111]">R$ {item.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="space-y-3 border-t border-[#111]/10 pt-6 font-space font-bold text-xs uppercase tracking-widest mt-auto">
              <div className="flex justify-between">
                <span className="opacity-60 text-[#111]">Subtotal</span>
                <span className="text-[#111]">R$ {subtotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-60 text-[#111]">Logística (Expresso)</span>
                <span className="text-[#111]">R$ {shipping.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-60 text-[#111]">Taxação Estimada</span>
                <span className="text-[#111]">R$ {tax.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between text-2xl text-[#CC1616] pt-4 font-bebas font-black">
                <span>Total Geral</span>
                <span>R$ {total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
              </div>
            </div>

            <button 
              disabled={step < 3}
              onClick={handleExecutePurchase}
              className={`w-full mt-8 py-5 font-bebas text-xl uppercase tracking-[0.2em] transition-all transform active:scale-95 border-none outline-none ${step === 3 ? 'bg-gradient-to-br from-[#CC1616] to-[#86000d] text-white shadow-lg' : 'bg-[#111]/10 text-[#111]/40 cursor-not-allowed'}`}
            >
              Executar Compra
            </button>
          </div>

          {/* Guarantee Badges */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { icon: ShieldCheck, label: 'Seguro' },
              { icon: Clock, label: 'Rastreado' },
              { icon: Verified, label: 'Garantia' }
            ].map((badge, i) => (
              <div key={i} className="flex flex-col items-center justify-center p-4 bg-white border border-[#111]/5 text-center opacity-70 group hover:opacity-100 transition-opacity">
                <badge.icon className="w-5 h-5 mb-2 text-[#8a9a7a]" />
                <span className="text-[8px] font-bold uppercase tracking-widest font-space text-[#111]">{badge.label}</span>
              </div>
            ))}
          </div>
        </aside>
      </main>
    </div>
  );
};

export default Checkout;
