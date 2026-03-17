import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { mockData } from '../data/mockData';
import { ShoppingCart, ChevronRight, Truck, ShieldCheck, ArrowLeft, Plus, Minus, AlertTriangle } from 'lucide-react';
import { toast } from 'react-hot-toast';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { adicionarAoCarrinho } = useShop();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('');
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [cep, setCep] = useState('');
  const [shippingResult, setShippingResult] = useState(null);
  const [calculating, setCalculating] = useState(false);
  const [sizeError, setSizeError] = useState(false);

  const product = mockData.find(p => p.id === parseInt(id));

  const maskCEP = (value) => {
    return value
      .replace(/\D/g, '')
      .replace(/(\d{5})(\d)/, '$1-$2')
      .replace(/(-\d{3})\d+?$/, '$1');
  };

  const calculateShipping = (e) => {
    e.preventDefault();
    if (cep.length < 8) return;
    setCalculating(true);
    setShippingResult(null);
    
    // Mock shipping calculation
    setTimeout(() => {
      const isSC = cep.startsWith('88') || cep.startsWith('89');
      setShippingResult({
        price: isSC ? 15.90 : 29.90,
        days: isSC ? '2-4 dias úteis' : '5-10 dias úteis',
        isLocal: cep.startsWith('888') // Criciúma/Region
      });
      setCalculating(false);
    }, 1000);
  };

  if (!product) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-20 text-center">
        <h1 className="text-3xl font-black text-gray-800 uppercase mb-4">Produto não encontrado</h1>
        <Link to="/catalogo" className="text-escarlate font-bold hover:underline flex items-center gap-2">
          <ArrowLeft size={20} /> Voltar ao catálogo
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (product.sizes && !selectedSize) {
      setSizeError(true);
      toast.error('Selecione um tamanho primeiro!', {
        style: {
          border: '1px solid #6d1616',
          padding: '16px',
          color: '#6d1616',
        },
        iconTheme: {
          primary: '#6d1616',
          secondary: '#FFFAEE',
        },
      });
      return;
    }
    
    setSizeError(false);
    
    adicionarAoCarrinho({ 
      ...product, 
      size: selectedSize, 
      quantity: quantity 
    });

    toast.success(`${quantity}x ${product.name} adicionado ao carregamento!`, {
      icon: '🛡️',
    });
  };

  return (
    <div className="bg-white flex-1 relative">
      {/* Size Guide Modal */}
      {showSizeGuide && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-2xl rounded-none shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="bg-militar p-4 flex justify-between items-center">
              <h2 className="text-white font-black uppercase tracking-widest text-sm">Guia de Medidas - Força Brasil</h2>
              <button onClick={() => setShowSizeGuide(false)} className="text-white hover:rotate-90 transition-transform">
                <Plus size={24} className="rotate-45" />
              </button>
            </div>
            <div className="p-8 overflow-y-auto max-h-[80vh]">
              <p className="text-gray-500 text-xs font-bold uppercase mb-6 tracking-widest border-b border-gray-100 pb-2">Confira as medidas aproximadas em centímetros (cm)</p>
              
              {product.category === 'Vestuário' && (
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-superficie">
                      <th className="p-3 border border-gray-100 text-[10px] font-black uppercase">Tamanho</th>
                      <th className="p-3 border border-gray-100 text-[10px] font-black uppercase">Altura</th>
                      <th className="p-3 border border-gray-100 text-[10px] font-black uppercase">Peito</th>
                    </tr>
                  </thead>
                  <tbody className="text-[11px] font-bold text-gray-600 uppercase">
                    <tr><td className="p-3 border border-gray-100 bg-gray-50">P</td><td className="p-3 border border-gray-100">68 cm</td><td className="p-3 border border-gray-100">50 cm</td></tr>
                    <tr><td className="p-3 border border-gray-100 bg-gray-50">M</td><td className="p-3 border border-gray-100">70 cm</td><td className="p-3 border border-gray-100">52 cm</td></tr>
                    <tr><td className="p-3 border border-gray-100 bg-gray-50">G</td><td className="p-3 border border-gray-100">72 cm</td><td className="p-3 border border-gray-100">54 cm</td></tr>
                    <tr><td className="p-3 border border-gray-100 bg-gray-50">GG</td><td className="p-3 border border-gray-100">74 cm</td><td className="p-3 border border-gray-100">56 cm</td></tr>
                  </tbody>
                </table>
              )}

              {product.category === 'Calçados' && (
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-superficie">
                      <th className="p-3 border border-gray-100 text-[10px] font-black uppercase">NúmeroBR</th>
                      <th className="p-3 border border-gray-100 text-[10px] font-black uppercase">Palmilha (cm)</th>
                    </tr>
                  </thead>
                  <tbody className="text-[11px] font-bold text-gray-600 uppercase">
                    <tr><td className="p-3 border border-gray-100 bg-gray-50">38</td><td className="p-3 border border-gray-100">25.3 cm</td></tr>
                    <tr><td className="p-3 border border-gray-100 bg-gray-50">39</td><td className="p-3 border border-gray-100">26.0 cm</td></tr>
                    <tr><td className="p-3 border border-gray-100 bg-gray-50">40</td><td className="p-3 border border-gray-100">26.6 cm</td></tr>
                    <tr><td className="p-3 border border-gray-100 bg-gray-50">41</td><td className="p-3 border border-gray-100">27.3 cm</td></tr>
                    <tr><td className="p-3 border border-gray-100 bg-gray-50">42</td><td className="p-3 border border-gray-100">28.0 cm</td></tr>
                  </tbody>
                </table>
              )}

              {product.subCategory === 'Calças' && (
                <table className="w-full text-left border-collapse mt-4">
                  <thead>
                    <tr className="bg-superficie">
                      <th className="p-3 border border-gray-100 text-[10px] font-black uppercase">Tamanho</th>
                      <th className="p-3 border border-gray-100 text-[10px] font-black uppercase">Cintura</th>
                      <th className="p-3 border border-gray-100 text-[10px] font-black uppercase">Comprimento</th>
                    </tr>
                  </thead>
                  <tbody className="text-[11px] font-bold text-gray-600 uppercase">
                    <tr><td className="p-3 border border-gray-100 bg-gray-50">38</td><td className="p-3 border border-gray-100">80 cm</td><td className="p-3 border border-gray-100">105 cm</td></tr>
                    <tr><td className="p-3 border border-gray-100 bg-gray-50">40</td><td className="p-3 border border-gray-100">84 cm</td><td className="p-3 border border-gray-100">106 cm</td></tr>
                    <tr><td className="p-3 border border-gray-100 bg-gray-50">42</td><td className="p-3 border border-gray-100">88 cm</td><td className="p-3 border border-gray-100">107 cm</td></tr>
                  </tbody>
                </table>
              )}

              {product.category !== 'Vestuário' && product.category !== 'Calçados' && product.subCategory !== 'Calças' && (
                <div className="text-center py-8">
                  <p className="text-gray-500 font-bold uppercase text-[10px]">Tamanho único para este equipamento.</p>
                </div>
              )}

              <div className="mt-8 p-4 bg-gray-50 border-l-4 border-escarlate">
                <p className="text-[10px] font-bold text-gray-500 uppercase leading-relaxed">
                  Dica: Para medir corretamente, utilize uma fita métrica e compare com uma peça de roupa que você já possua e que vista confortavelmente.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Breadcrumbs */}
      <div className="bg-superficie py-3 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
          <Link to="/" className="hover:text-militar">Home</Link>
          <ChevronRight size={12} />
          <Link to="/catalogo" className="hover:text-militar">Catálogo</Link>
          <ChevronRight size={12} />
          <Link to={`/catalogo?cat=${product.category}`} className="hover:text-militar">{product.category}</Link>
          <ChevronRight size={12} />
          <span className="text-gray-800">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          
          {/* Left: Product Image */}
          <div className="relative group">
            <div className="border border-gray-100 rounded-sm overflow-hidden bg-white aspect-square flex items-center justify-center p-8">
              <img 
                src={product.image} 
                alt={product.name} 
                className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="absolute top-6 left-6 bg-escarlate text-white font-black px-4 py-2 text-xs uppercase tracking-widest shadow-lg">
              Qualidade Força Brasil
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="flex flex-col">
            <span className="text-militar font-black text-xs uppercase tracking-[0.2em] mb-4">
              {product.category} {product.subCategory && `| ${product.subCategory}`}
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 uppercase tracking-tighter mb-6 leading-none">
              {product.name}
            </h1>
            
            <div className="flex items-center gap-4 mb-8 border-b border-gray-100 pb-8">
              <span className="text-gray-400 line-through text-lg font-bold">R$ {(product.price * 1.2).toFixed(2)}</span>
              <span className="text-4xl font-black text-escarlate">R$ {product.price.toFixed(2)}</span>
            </div>

            <p className="text-gray-600 font-medium leading-relaxed mb-8 text-lg border-l-4 border-militar pl-6">
              {product.description}
            </p>

            {/* Size Selector */}
            {product.sizes && (
              <div className="mb-10">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-900">Selecione o Tamanho</h3>
                  <button 
                    onClick={() => setShowSizeGuide(true)}
                    className="text-[10px] text-gray-400 font-bold uppercase cursor-pointer hover:text-escarlate underline"
                  >
                    Guia de Medidas
                  </button>
                </div>
                <div className={`flex flex-wrap gap-2 p-2 transition-all ${sizeError ? 'bg-red-50 ring-2 ring-escarlate' : ''}`}>
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => {
                        setSelectedSize(size);
                        setSizeError(false);
                      }}
                      className={`min-w-[50px] h-12 flex items-center justify-center border-2 font-black transition-all text-xs tracking-widest
                        ${selectedSize === size 
                          ? 'border-escarlate bg-escarlate text-white' 
                          : 'border-gray-100 bg-white text-gray-900 hover:border-militar'}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
                {sizeError && (
                  <p className="text-[10px] font-black text-escarlate mt-2 uppercase animate-pulse">
                    Campo obrigatório para este equipamento
                  </p>
                )}
              </div>
            )}

            <div className="flex flex-col gap-6 mb-8">
              {product.isControlled && (
                <div className="mb-4 bg-amber-50 border-l-4 border-amber-500 p-4 flex gap-4 items-start">
                  <AlertTriangle className="text-amber-500 shrink-0" size={24} />
                  <div>
                    <h4 className="text-amber-800 font-black text-xs uppercase tracking-widest mb-1">Produto Controlado (PCE)</h4>
                    <p className="text-amber-700 text-[10px] font-bold uppercase leading-tight">
                      A venda deste item exige comprovação de maioridade ou documentação técnica (CR/Funcional). 
                      A Força Brasil entrará em contato após a compra para validação.
                    </p>
                  </div>
                </div>
              )}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6">
                <div className="flex items-center border-2 border-gray-100 rounded-none h-14 justify-between sm:justify-start">
                  <button 
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="w-12 h-full flex items-center justify-center hover:bg-gray-50 transition-colors"
                    aria-label="Diminuir quantidade"
                    title="Diminuir quantidade"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-12 h-full flex items-center justify-center font-black text-lg border-x-2 border-gray-100">
                    {quantity}
                  </span>
                  <button 
                    onClick={() => setQuantity(q => q + 1)}
                    className="w-12 h-full flex items-center justify-center hover:bg-gray-50 transition-colors"
                    aria-label="Aumentar quantidade"
                    title="Aumentar quantidade"
                  >
                    <Plus size={16} />
                  </button>
                </div>
                
                <button 
                  onClick={handleAddToCart}
                  className="flex-1 h-14 bg-escarlate text-white font-black uppercase tracking-widest hover:bg-black transition-all flex items-center justify-center gap-3 shadow-xl hover:shadow-2xl translate-y-0 hover:-translate-y-1"
                >
                  <ShoppingCart size={20} />
                  Adicionar ao carrinho
                </button>
              </div>
            </div>

            {/* Shipping Calculator */}
            <div className="mb-10 bg-superficie p-6 border border-gray-100 mx-0">
              <div className="flex items-center gap-2 mb-4">
                <Truck size={18} className="text-militar" />
                <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-900">Calcular Frete</h3>
              </div>
              <form onSubmit={calculateShipping} className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="00000-000" 
                  value={cep}
                  onChange={(e) => setCep(maskCEP(e.target.value))}
                  className="flex-1 h-12 px-4 border-2 border-gray-100 outline-none focus:border-militar font-bold text-sm"
                />
                <button 
                  type="submit"
                  disabled={calculating || cep.length < 8}
                  className="bg-black text-white px-6 h-12 font-black text-[10px] uppercase tracking-widest hover:bg-militar transition-colors disabled:bg-gray-300"
                >
                  {calculating ? 'Calculando...' : 'Calcular'}
                </button>
              </form>
              
              {shippingResult && (
                <div className="mt-4 animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="flex justify-between items-center py-2 border-b border-gray-200 last:border-none">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black uppercase text-gray-900">
                        {shippingResult.isLocal ? 'Retirada em Loja (Criciúma)' : 'Envio Padrão'}
                      </span>
                      <span className="text-[10px] uppercase font-bold text-gray-400">Prazo: {shippingResult.days}</span>
                    </div>
                    <span className="text-sm font-black text-militar">
                      {shippingResult.isLocal ? 'GRÁTIS' : `R$ ${shippingResult.price.toFixed(2)}`}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-4 border-t border-gray-100 pt-8">
              <div className="flex items-center gap-3 text-gray-500">
                <Truck className="text-militar" size={24} />
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase text-gray-900 mb-0.5">Envio</span>
                  <span className="text-[10px] uppercase font-bold text-gray-400">Entrega rápida em todo o país</span>
                </div>
              </div>
              <div className="flex items-center gap-3 text-gray-500">
                <ShieldCheck className="text-militar" size={24} />
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase text-gray-900 mb-0.5">Garantia Força Brasil</span>
                  <span className="text-[10px] uppercase font-bold text-gray-400">100% Original e certificado</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Extended Description/Specs Placeholder */}
        <div className="mt-24">
          <div className="inline-block border-b-4 border-militar pb-2 mb-12">
            <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">Especificações Técnicas</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-gray-600 font-medium">
            <div>
              <p className="mb-4">Este equipamento foi desenvolvido sob os mais rigorosos padrões de qualidade operacional. Sua construção utiliza materiais de alta resistência projetados para suportar situações extremas de uso tático e sobrevivência.</p>
              <ul className="space-y-3">
                <li className="flex gap-2">
                  <span className="text-militar font-black">●</span>
                  <span>Material: Nylon 600D de alta densidade</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-militar font-black">●</span>
                  <span>Resistência: Testado em ambientes hostis</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-militar font-black">●</span>
                  <span>Versatilidade: Ajuste multidirecional</span>
                </li>
              </ul>
            </div>
            <div>
              <p className="mb-4">Instruções de Manutenção: Limpar apenas com pano úmido e sabão neutro. Não utilizar alvejantes. Secar à sombra em local ventilado para preservar a integridade das fibras e cores.</p>
              <div className="bg-superficie p-6 border-l-4 border-escarlate">
                <p className="text-sm italic">"Equipamento aprovado para operações em campo e uso tático profissional."</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
