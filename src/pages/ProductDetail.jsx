import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { ShoppingCart, ChevronRight, Truck, ShieldCheck, ArrowLeft, Plus, Minus, AlertTriangle } from 'lucide-react';
import { toast } from 'react-hot-toast';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, loading: contextLoading, adicionarAoCarrinho } = useShop();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('');
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [cep, setCep] = useState('');
  const [shippingResult, setShippingResult] = useState(null);
  const [calculating, setCalculating] = useState(false);
  const [sizeError, setSizeError] = useState(false);

  const product = products.find(p => String(p.id) === String(id));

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

  if (contextLoading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-20 text-center bg-[var(--color-cream)]">
        <div className="w-12 h-12 border-4 border-[var(--color-cta)] border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-muted)]">Acessando Banco de Dados Operacional...</p>
      </div>
    );
  }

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
    <div className="bg-[var(--color-cream)] flex-1 relative">
      {/* Size Guide Modal */}
      {showSizeGuide && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-2xl rounded-none shadow-2xl overflow-hidden">
            <div className="bg-[var(--color-ink)] p-4 flex justify-between items-center">
              <h2 className="text-white font-bold uppercase tracking-widest text-xs">Guia de Medidas — Força Brasil</h2>
              <button onClick={() => setShowSizeGuide(false)} className="text-white hover:text-[var(--color-cta)] transition-colors">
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
      <div className="bg-white border-b border-[var(--color-border)] py-3">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2 text-[9px] font-bold text-[var(--color-muted)] uppercase tracking-widest">
            <Link to="/" className="hover:text-[var(--color-ink)] transition-colors">Equipamento</Link>
            <ChevronRight size={10} />
            <Link to={`/catalogo?cat=${product.category}`} className="hover:text-[var(--color-ink)] transition-colors">{product.category}</Link>
            <ChevronRight size={10} />
            <span className="text-[var(--color-ink)]">{product.name}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className={`w-1.5 h-1.5 rounded-full ${product.stock > 0 ? 'bg-emerald-500' : 'bg-red-500'}`} />
            <span className={`text-[9px] font-bold uppercase tracking-widest ${product.stock > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
              {product.stock > 0 ? 'Em Estoque. Pronto para Envio' : 'Esgotado em nossa base principal'}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          
          {/* Left: Product Image Grid */}
          <div>
            <div className="bg-white border border-[var(--color-border)] aspect-square overflow-hidden flex items-center justify-center p-8 group">
              <img 
                src={product.image} 
                alt={product.name} 
                className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <p className="text-[8px] font-bold uppercase tracking-widest text-[var(--color-muted)] mt-2 text-center">Vista Frontal_01</p>
          </div>

          {/* Right: Product Info */}
          <div className="flex flex-col">
            <span className="text-[9px] font-bold uppercase tracking-widest text-[var(--color-muted)] mb-3">
              Série Elite Performance
            </span>
            <h1 className="text-5xl md:text-6xl text-[var(--color-ink)] leading-none mb-4">
              {product.name.toUpperCase()}
            </h1>
            
            <div className="flex items-baseline gap-4 mb-2">
              <span className="font-heading text-4xl text-[var(--color-ink)]">R$ {product.price.toFixed(2).replace('.', ',')}</span>
              <span className="text-[var(--color-muted)] line-through text-lg font-medium">R$ {(product.price * 1.3).toFixed(2).replace('.', ',')}</span>
            </div>
            <p className="text-[10px] font-medium text-[var(--color-muted)] mb-6">
              ou 12x de R$ {(product.price / 12).toFixed(2).replace('.', ',')} sem juros
            </p>

            {/* PCE Warning */}
            {product.isControlled && (
              <div className="mb-6 bg-amber-50 border-l-4 border-amber-500 p-4 flex gap-3 items-start">
                <AlertTriangle className="text-amber-500 shrink-0" size={16} />
                <div>
                  <h4 className="text-amber-800 font-bold text-[9px] uppercase tracking-widest mb-1">Produto Controlado (PCE)</h4>
                  <p className="text-amber-700 text-[9px] font-medium leading-relaxed">
                    A venda deste item exige comprovação de maioridade ou documentação técnica (CR/Funcional). A Força Brasil entrará em contato após a compra para validação.
                  </p>
                </div>
              </div>
            )}

            {/* Size Selector */}
            {product.sizes && (
              <div className="mb-6">
                <div className="flex justify-between items-center mb-3">
                  <label className="text-[9px] font-bold uppercase tracking-widest text-[var(--color-muted)]">Tabela_de_Medidas (USA)</label>
                  <button 
                    onClick={() => setShowSizeGuide(true)}
                    className="text-[9px] text-[var(--color-cta)] font-bold uppercase tracking-widest hover:underline"
                  >
                    Guia de Medidas
                  </button>
                </div>
                <div className={`flex flex-wrap gap-2 ${sizeError ? 'ring-1 ring-[var(--color-cta)] p-2' : ''}`}>
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => { setSelectedSize(size); setSizeError(false); }}
                      className={`min-w-[56px] h-12 border font-bold text-sm tracking-widest transition-all
                        ${selectedSize === size 
                          ? 'border-[var(--color-ink)] bg-[var(--color-ink)] text-white' 
                          : 'border-[var(--color-border)] text-[var(--color-ink)] hover:border-[var(--color-ink)]'}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
                {sizeError && (
                  <p className="text-[9px] font-bold text-[var(--color-cta)] mt-2 uppercase tracking-widest">
                    ⚠ Selecione um tamanho
                  </p>
                )}
              </div>
            )}

            {/* Quantity + Add to Cart */}
            <div className="flex flex-col gap-3 mb-8">
              <div className="flex items-center border border-[var(--color-border)] w-fit">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="w-10 h-12 flex items-center justify-center hover:bg-[var(--color-cream)] transition-colors">
                  <Minus size={14} />
                </button>
                <span className="w-10 h-12 flex items-center justify-center font-bold text-sm border-x border-[var(--color-border)]">{quantity}</span>
                <button onClick={() => setQuantity(q => q + 1)} className="w-10 h-12 flex items-center justify-center hover:bg-[var(--color-cream)] transition-colors">
                  <Plus size={14} />
                </button>
              </div>

              <button 
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className={`w-full h-14 font-bold uppercase tracking-widest text-sm transition-colors flex items-center justify-center gap-3
                  ${product.stock > 0 
                    ? 'bg-[var(--color-cta)] text-white hover:bg-[var(--color-cta-hover)]' 
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
              >
                {product.stock > 0 ? (
                  <>
                    <ShoppingCart size={18} />
                    Adicionar ao Carrinho
                  </>
                ) : (
                  'PRODUTO ESGOTADO'
                )}
              </button>
              <button className="w-full h-12 border border-[var(--color-ink)] text-[var(--color-ink)] font-bold uppercase tracking-widest text-[11px] hover:bg-[var(--color-ink)] hover:text-white transition-colors">
                Reservar em Loja Física
              </button>
            </div>

            {/* Tech Specs */}
            <div className="border-t border-[var(--color-border)] pt-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="flex gap-1">
                  {[...Array(4)].map((_,i) => <div key={i} className="w-1 h-3 bg-[var(--color-ink)]" />)}
                </div>
                <span className="text-[9px] font-bold uppercase tracking-widest text-[var(--color-muted)]">Especificações Técnicas</span>
              </div>
              <div className="space-y-2">
                {product.specs && typeof product.specs === 'object' ? (
                  Object.entries(product.specs).map(([label, value]) => (
                    <div key={label} className="flex items-center justify-between py-2 border-b border-[var(--color-border)]">
                      <span className="text-[9px] font-bold uppercase tracking-widest text-[var(--color-muted)]">{label.replace(/_/g, ' ')}</span>
                      <span className="text-[9px] font-bold uppercase tracking-widest text-[var(--color-ink)]">
                        {Array.isArray(value) ? value.join(', ') : String(value)}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-[9px] text-[var(--color-muted)] italic">Especificações não disponíveis para este item.</p>
                )}
              </div>
            </div>

            {/* Shipping Calculator */}
            <div className="mt-6 bg-white border border-[var(--color-border)] p-5">
              <div className="flex items-center gap-2 mb-3">
                <Truck size={14} className="text-[var(--color-sage)]" />
                <h3 className="text-[9px] font-bold uppercase tracking-widest text-[var(--color-ink)]">Calcular Frete</h3>
              </div>
              <form onSubmit={calculateShipping} className="flex gap-2">
                <input 
                  type="text" placeholder="00000-000" value={cep}
                  onChange={e => setCep(maskCEP(e.target.value))}
                  className="flex-1 h-10 px-3 border border-[var(--color-border)] outline-none focus:border-[var(--color-ink)] text-sm font-medium transition-colors"
                />
                <button type="submit" disabled={calculating || cep.length < 8}
                  className="bg-[var(--color-ink)] text-white px-5 h-10 font-bold text-[9px] uppercase tracking-widest hover:bg-[var(--color-cta)] transition-colors disabled:bg-[var(--color-border)] disabled:cursor-not-allowed">
                  {calculating ? '...' : 'Calcular'}
                </button>
              </form>
              {shippingResult && (
                <div className="mt-3 flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
                  <span className="text-[var(--color-muted)]">{shippingResult.isLocal ? 'Retirada em Loja' : 'Envio Padrão'} · {shippingResult.days}</span>
                  <span className="text-[var(--color-ink)]">{shippingResult.isLocal ? 'GRÁTIS' : `R$ ${shippingResult.price.toFixed(2)}`}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Field Engineering Banner */}
        <div className="mt-16 bg-[var(--color-sage-light)] p-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl text-[var(--color-ink)] mb-4">
              ENGENHARIA DE CAMPO:<br />CONSTRUÍDO PARA A MISSÃO.
            </h2>
            <p className="text-sm font-medium text-[var(--color-muted)] leading-relaxed">
              Este equipamento foi desenvolvido sob os mais rigorosos padrões de qualidade operacional. Sua construção utiliza materiais de alta resistência projetados para suportar situações extremas.
            </p>
          </div>
          <div>
            <p className="text-sm font-medium text-[var(--color-muted)] leading-relaxed">
              Equipado com sistemas de última geração, reduz o peso total sem comprometer a capacidade de carga. O interior acolchoado garante ventilação superior em operações prolongadas.
            </p>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-6 border border-[var(--color-border)] bg-white p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl text-[var(--color-ink)]">RELATÓRIOS DE CAMPO</h3>
            <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-muted)] mt-1">
              Assine para receber novos lançamentos e briefings técnicos.
            </p>
          </div>
          <form className="flex gap-0 w-full max-w-sm" onSubmit={e => e.preventDefault()}>
            <input
              type="email" placeholder="Endereço_de_email"
              className="flex-1 border border-[var(--color-border)] px-4 py-2.5 text-sm font-medium outline-none focus:border-[var(--color-ink)] transition-colors"
            />
            <button className="bg-[var(--color-ink)] text-white px-6 py-2.5 font-bold uppercase tracking-widest text-[10px] hover:bg-[var(--color-cta)] transition-colors shrink-0">
              Cadastrar
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
