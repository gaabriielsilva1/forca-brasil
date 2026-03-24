import React from 'react';
import { X, Minus, Plus, AlertTriangle, ShieldCheck, CreditCard, QrCode } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const Cart = () => {
  const { cartItems, removerDoCarrinho, updateQuantity, cartTotal } = useShop();
  const hasControlledItems = cartItems.some(item => item.isControlled);
  const shipping = cartTotal > 0 ? 45.00 : 0;
  const discount = cartTotal > 500 ? 31.00 : 0;
  const total = cartTotal + shipping - discount;

  return (
    <div className="bg-[var(--color-cream)] flex-1 py-12">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-5xl md:text-7xl text-[var(--color-ink)]">CARRINHO DE COMPRAS</h1>
          <div className="flex items-center gap-3 mt-2">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[var(--color-muted)]">
              {cartItems.length} {cartItems.length === 1 ? 'item selecionado' : 'itens selecionados'}
            </p>
            {cartItems.length > 0 && (
              <>
                <span className="w-1.5 h-1.5 bg-[var(--color-cta)] rounded-full" />
                <p className="text-[11px] font-bold uppercase tracking-widest text-[var(--color-cta)]">
                  Status: Pronto para Checkout
                </p>
              </>
            )}
          </div>
        </div>

        {/* PCE Warning */}
        {hasControlledItems && (
          <div className="mb-6 bg-amber-50 border border-amber-200 border-l-4 border-l-amber-500 p-4 flex gap-3 items-start">
            <AlertTriangle className="text-amber-500 shrink-0 mt-0.5" size={18} />
            <div>
              <p className="text-amber-800 font-bold text-[10px] uppercase tracking-widest mb-0.5">
                🔒 Produtos Controlados (PCE) no seu carrinho
              </p>
              <p className="text-amber-700 text-[10px] font-medium leading-relaxed">
                Um ou mais itens exigem verificação de documentação (RG, CR ou Funcional). Nossa equipe entrará em contato via WhatsApp após o pagamento para validação.
              </p>
            </div>
          </div>
        )}

        {cartItems.length === 0 ? (
          <div className="bg-white border border-[var(--color-border)] p-24 text-center">
            <p className="text-3xl text-[var(--color-ink)] mb-4">SUA MISSÃO AINDA NÃO TEM EQUIPAMENTOS</p>
            <p className="text-[var(--color-muted)] font-medium mb-8">Adicione itens ao carrinho para começar.</p>
            <Link
              to="/catalogo"
              className="inline-block bg-[var(--color-cta)] text-white px-8 py-3 text-[11px] font-bold uppercase tracking-widest hover:bg-[var(--color-cta-hover)] transition-colors"
            >
              Ver Equipamentos
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">

            {/* Cart Items */}
            <div className="flex-1 space-y-6">
              {cartItems.map(item => (
                <div key={`${item.id}-${item.size}`} className="bg-white border border-[var(--color-border)] flex gap-5 p-5">
                  {/* Image */}
                  <div className="w-28 h-28 bg-[var(--color-cream)] flex-shrink-0 flex items-center justify-center p-2">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="text-[9px] font-bold uppercase tracking-widest text-[var(--color-muted)] mb-1">
                          Categoria: {item.category}
                        </p>
                        <h3 className="text-base font-bold uppercase text-[var(--color-ink)] leading-tight">
                          {item.name}
                          {item.isControlled && <span className="ml-2 text-amber-500">🔒</span>}
                        </h3>
                      </div>
                      <button
                        onClick={() => { removerDoCarrinho(item.cartId); toast.success('Item removido.'); }}
                        className="text-[var(--color-muted)] hover:text-[var(--color-cta)] transition-colors shrink-0 ml-4"
                      >
                        <X size={16} />
                      </button>
                    </div>

                    {/* Attributes */}
                    <div className="flex flex-wrap gap-4 text-[9px] font-bold uppercase tracking-widest text-[var(--color-muted)] mb-4">
                      {item.size && <div><span className="block text-[var(--color-muted)/50] mb-0.5">Tamanho</span><span className="text-[var(--color-ink)]">{item.size}</span></div>}
                      <div><span className="block text-[var(--color-muted)/50] mb-0.5">ID</span><span className="text-[var(--color-ink)]">#TAC-{String(item.id).padStart(5, '0')}</span></div>
                    </div>

                    <div className="flex items-center justify-between">
                      {/* Quantity */}
                      <div className="flex items-center gap-3 border border-[var(--color-border)] px-3 py-1">
                        <button
                          onClick={() => updateQuantity ? updateQuantity(item.cartId, Math.max(1, (item.quantity || 1) - 1)) : null}
                          className="text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="text-[11px] font-bold w-6 text-center">
                          {String(item.quantity || 1).padStart(2, '0')}
                        </span>
                        <button
                          onClick={() => updateQuantity ? updateQuantity(item.cartId, (item.quantity || 1) + 1) : null}
                          className="text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <span className="font-heading text-2xl text-[var(--color-ink)]">
                        R$ {item.price.toFixed(2).replace('.', ',')}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="w-full lg:w-80 flex-shrink-0 space-y-4">

              <div className="bg-[var(--color-ink)] text-white p-6">
                <h2 className="font-heading text-2xl mb-5">RESUMO DO PEDIDO</h2>

                <div className="space-y-3 text-[11px] font-bold uppercase tracking-widest border-b border-white/10 pb-4 mb-4">
                  <div className="flex justify-between">
                    <span className="text-white/60">Subtotal ({cartItems.length} itens)</span>
                    <span>R$ {cartTotal.toFixed(2).replace('.', ',')}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between">
                      <span className="text-white/60">Descontos Aplicados</span>
                      <span className="text-[var(--color-cta)]">- R$ {discount.toFixed(2).replace('.', ',')}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-white/60">Estimativa de Frete</span>
                    <span>R$ {shipping.toFixed(2).replace('.', ',')}</span>
                  </div>
                </div>

                {/* CEP */}
                <div className="mb-4">
                  <p className="text-[9px] font-bold uppercase tracking-widest text-white/50 mb-2">Cálculo de Entrega</p>
                  <div className="flex">
                    <input
                      placeholder="Insira seu CEP"
                      className="flex-1 bg-white/5 border border-white/10 text-white text-[10px] px-3 py-2 outline-none placeholder:text-white/30"
                    />
                    <button className="bg-[var(--color-sage)] text-white text-[9px] font-bold uppercase tracking-widest px-3 hover:bg-[var(--color-sage-dark)] transition-colors">
                      Calcular
                    </button>
                  </div>
                </div>

                <div className="flex items-baseline justify-between mb-5">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-white/60">Total Final</span>
                  <span className="font-heading text-3xl text-[var(--color-cta)]">
                    R$ {total.toFixed(2).replace('.', ',')}
                  </span>
                </div>

                <Link
                  to="/checkout"
                  className="block w-full text-center bg-[var(--color-cta)] text-white py-3.5 font-bold uppercase tracking-widest text-[11px] hover:bg-[var(--color-cta-hover)] transition-colors"
                >
                  Finalizar Compra
                </Link>

                <div className="flex items-center justify-center gap-3 mt-4">
                  <p className="text-[9px] font-bold uppercase tracking-widest text-white/40">Pagamento Seguro Via</p>
                </div>
                <div className="flex gap-3 justify-center mt-2">
                  <CreditCard size={22} className="text-white/40" />
                  <QrCode size={22} className="text-white/40" />
                </div>
              </div>

              {/* Guarantee */}
              <div className="bg-[var(--color-sage-light)] border border-[var(--color-border)] p-4 flex gap-3 items-start">
                <ShieldCheck size={18} className="text-[var(--color-sage-dark)] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-ink)] mb-0.5">Garantia de Missão</p>
                  <p className="text-[10px] font-medium text-[var(--color-muted)] leading-relaxed">
                    Troca grátis em até 30 dias para qualquer equipamento de combate ou vestuário.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
