import React from 'react';
import { Trash2, ShoppingCart, ArrowRight, AlertTriangle } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const Cart = () => {
  const { cartItems, removerDoCarrinho, updateQuantity, cartTotal } = useShop();
  const hasControlledItems = cartItems.some(item => item.isControlled);

  return (
    <div className="bg-superficie flex-1 py-12">
      <div className="max-w-5xl mx-auto px-4">
        
        <div className="flex items-center gap-3 mb-8">
           <ShoppingCart size={32} className="text-militar" />
           <h1 className="text-3xl font-black uppercase text-gray-900">Carrinho de Compras</h1>
        </div>

        {/* PCE Warning */}
        {hasControlledItems && (
          <div className="mb-6 bg-amber-50 border border-amber-300 border-l-4 border-l-amber-500 p-4 flex gap-3 items-start">
            <AlertTriangle className="text-amber-500 shrink-0 mt-0.5" size={20} />
            <div>
              <h3 className="text-amber-800 font-black text-[10px] uppercase tracking-widest mb-1">
                🔒 Produtos Controlados (PCE) no seu carrinho
              </h3>
              <p className="text-amber-700 text-[10px] font-bold leading-relaxed uppercase">
                Um ou mais itens exigem verificação de documentação (RG, CR ou Funcional). Nossa equipe entrará em contato via WhatsApp após o pagamento para validação. Sem validação, o produto não será despachado e o valor será reembolsado.
              </p>
            </div>
          </div>
        )}
        
        {cartItems.length === 0 ? (
          <div className="bg-white p-16 rounded-sm shadow-sm border border-gray-200 text-center flex flex-col items-center">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
               <ShoppingCart size={40} className="text-gray-300" />
            </div>
            <h2 className="text-2xl font-black text-gray-800 uppercase mb-3">Seu carrinho está vazio</h2>
            <p className="text-gray-500 font-medium mb-8">Os melhores equipamentos táticos aguardam por você.</p>
            <Link to="/catalogo" className="bg-militar text-white px-8 py-3 font-bold uppercase rounded-sm hover:bg-[#2c3a26] transition-colors shadow-md tracking-wider">
              Continuar Comprando
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Lista de Itens */}
            <div className="flex-1">
              <div className="bg-white rounded-sm shadow-sm border border-gray-200 overflow-hidden">
                <div className="hidden md:grid grid-cols-12 gap-4 bg-gray-50 p-4 border-b border-gray-200 text-sm font-bold text-gray-600 uppercase tracking-wider">
                  <div className="col-span-6">Produto</div>
                  <div className="col-span-3 text-center">Quantidade</div>
                  <div className="col-span-2 text-right">Preço</div>
                  <div className="col-span-1"></div>
                </div>
                
                <div className="divide-y divide-gray-100">
                  {cartItems.map(item => (
                    <div key={item.cartId} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center p-4">
                      
                      <div className="col-span-1 md:col-span-6 flex items-center gap-4">
                        <div className="w-20 h-20 bg-superficie rounded-sm overflow-hidden flex-shrink-0 border border-gray-100">
                           <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex flex-col">
                          <h3 className="font-bold text-gray-800 leading-tight">{item.name}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-[10px] text-gray-400 font-bold uppercase">{item.category}</span>
                            {item.size && (
                              <span className="text-[10px] bg-militar text-white px-2 py-0.5 font-black uppercase rounded-sm">Tam: {item.size}</span>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <div className="col-span-1 md:col-span-3 flex justify-center mt-4 md:mt-0">
                        <div className="flex items-center border border-gray-300 rounded-sm overflow-hidden">
                          <button 
                            onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
                            className="w-10 h-10 bg-gray-50 hover:bg-gray-100 flex items-center justify-center font-bold text-gray-600 transition-colors"
                            aria-label="Diminuir quantidade"
                            title="Diminuir quantidade"
                          >-</button>
                          <span className="w-12 h-10 flex items-center justify-center font-bold bg-white text-gray-800 border-x border-gray-300">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
                            className="w-10 h-10 bg-gray-50 hover:bg-gray-100 flex items-center justify-center font-bold text-gray-600 transition-colors"
                            aria-label="Aumentar quantidade"
                            title="Aumentar quantidade"
                          >+</button>
                        </div>
                      </div>

                      <div className="col-span-1 md:col-span-2 text-right mt-2 md:mt-0">
                        <span className="font-black text-militar text-lg">R$ {(item.price * item.quantity).toFixed(2)}</span>
                      </div>

                      <div className="col-span-1 md:col-span-1 flex justify-end mt-2 md:mt-0">
                        <button 
                          onClick={() => {
                            removerDoCarrinho(item.cartId);
                            toast.error(`${item.name} removido do carregamento.`);
                          }}
                          className="text-gray-400 hover:text-escarlate p-2 transition-colors"
                          aria-label="Remover item"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>

                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Resumo */}
            <div className="w-full lg:w-80 flex-shrink-0">
              <div className="bg-white p-6 rounded-sm shadow-sm border border-gray-200">
                <h2 className="text-lg font-black uppercase text-gray-800 mb-6 border-b border-gray-100 pb-4">Resumo do Pedido</h2>
                
                <div className="flex justify-between mb-4 text-gray-600 font-medium pb-4 border-b border-gray-100">
                  <span>Subtotal</span>
                  <span>R$ {cartTotal.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xl font-bold uppercase text-gray-800">Total</span>
                  <span className="text-2xl font-black text-militar flex-shrink-0">R$ {cartTotal.toFixed(2)}</span>
                </div>
                
                <Link 
                  to="/checkout"
                  className="w-full bg-escarlate text-white font-black py-4 rounded-sm uppercase tracking-wider hover:bg-red-800 transition-colors flex items-center justify-center gap-2 shadow-md"
                >
                  Finalizar Compra <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
