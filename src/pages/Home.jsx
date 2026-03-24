import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingCart } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { toast } from 'react-hot-toast';
import heroImg from '../assets/hero.png';
import QuickSizeModal from '../components/QuickSizeModal';

// ─── Reusable Product Card ────────────────────────────────────────────────────
const ProductCard = ({ product, onAddToCart, badge }) => (
  <div className="group flex flex-col bg-white border border-[var(--color-border)] h-full">
    <Link to={`/produto/${product.id}`} className="relative overflow-hidden aspect-square bg-[var(--color-cream)] flex items-center justify-center p-6">
      {badge && (
        <span className="absolute top-3 left-3 bg-[var(--color-ink)] text-white text-[10px] font-bold px-2 py-1 uppercase tracking-widest z-10">
          {badge}
        </span>
      )}
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
    </Link>
    <div className="p-5 flex flex-col flex-1">
      <span className="text-[11px] font-bold uppercase tracking-widest text-[var(--color-muted)] mb-1">
        {product.subCategory || product.category}
      </span>
      <Link to={`/produto/${product.id}`}>
        <h3 className="text-base font-bold text-[var(--color-ink)] uppercase leading-tight hover:text-[var(--color-cta)] transition-colors line-clamp-2 mb-1">
          {product.name}
        </h3>
      </Link>
      <p className="text-[12px] text-[var(--color-muted)] line-clamp-1 mb-4">{product.description}</p>
      
      <div className="mt-auto pt-3 border-t border-[var(--color-border)] flex items-end justify-between">
        <div className="flex flex-col">
          {product.oldPrice && (
            <span className="text-[11px] line-through text-[var(--color-muted)] leading-none mb-1">
              R$ {product.oldPrice.toFixed(2).replace('.', ',')}
            </span>
          )}
          <span className="font-heading text-2xl text-[var(--color-cta)] leading-none">
            R$ {product.price.toFixed(2).replace('.', ',')}
          </span>
        </div>
        <button
          onClick={() => onAddToCart(product)}
          className="w-10 h-10 bg-[var(--color-ink)] text-white flex items-center justify-center hover:bg-[var(--color-cta)] transition-all transform hover:scale-105 active:scale-95 shadow-md"
        >
          <ShoppingCart size={18} />
        </button>
      </div>
    </div>
  </div>
);

// ─── Home Page ───────────────────────────────────────────────────────────────
const Home = () => {
  const { products, loading, adicionarAoCarrinho } = useShop();
  const [sizeModal, setSizeModal] = useState({ isOpen: false, product: null });

  const topSellers = products.slice(0, 4);
  const newArrivals = products.slice(8, 12);

  const handleAddToCart = (product) => {
    if (product.sizes) {
      setSizeModal({ isOpen: true, product });
    } else {
      adicionarAoCarrinho(product);
      toast.success(`${product.name} adicionado!`, { icon: '📦' });
    }
  };

  return (
    <div className="bg-[var(--color-cream)] relative overflow-x-hidden">
      {/* ── HERO ───────────────────────────────────────────────────────── */}
      {/* ── HERO ───────────────────────────────────────────────────────── */}
      <section className="relative h-[calc(100vh-5rem)] flex items-center overflow-hidden">
        {/* Imagem de Fundo em Camada Total */}
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          style={{ 
            backgroundImage: `url(${heroImg})`,
            backgroundColor: 'var(--color-ink)' // Fallback
          }}
        />
        
        {/* Gradiente de Legibilidade - do canto inferior esquerdo para cima */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-ink)]/90 via-[var(--color-ink)]/40 to-transparent z-0" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="animate-in fade-in slide-in-from-bottom-6 duration-1000">
            <h1 className="text-white text-6xl md:text-[110px] leading-[0.85] font-black mb-8 tracking-tighter uppercase italic drop-shadow-2xl">
              EQUIPAMENTOS<br /><span className="text-white">DE QUALIDADE</span>
            </h1>
            
            <div className="w-48 h-1.5 bg-[var(--color-cta)] mb-8 shadow-lg shadow-[var(--color-cta)]/20" />
            
            <p className="text-white/90 text-base md:text-xl font-medium mb-12 max-w-lg leading-relaxed border-l-2 border-white/20 pl-6">
              A melhor seleção de equipamentos para suas aventuras. Qualidade e resistência em cada detalhe para o seu dia a dia.
            </p>

            <div className="flex flex-wrap gap-6">
              <Link
                to="/catalogo"
                className="bg-[var(--color-cta)] text-white px-12 py-5 text-[12px] font-black uppercase tracking-[0.2em] hover:bg-[var(--color-cta-hover)] transition-all transform hover:-translate-y-1 shadow-2xl shadow-[var(--color-cta)]/40"
              >
                Ver Coleção
              </Link>
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-transparent border-2 border-white/40 text-white px-12 py-5 text-[12px] font-black uppercase tracking-[0.2em] hover:bg-white hover:text-[var(--color-ink)] transition-all transform hover:-translate-y-1"
              >
                Fale Conosco
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── TOP SELLERS ────────────────────────────────────────────────── */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-8">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <div className="w-1 h-6 bg-[var(--color-cta)]" />
                <h2 className="text-4xl text-[var(--color-ink)]">MAIS VENDIDOS</h2>
              </div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-muted)] ml-4">
                Confira os produtos mais desejados pelos nossos clientes
              </p>
            </div>
            <Link
              to="/catalogo"
              className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-cta)] hover:underline flex items-center gap-1"
            >
              Ver Catálogo <ArrowRight size={12} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {topSellers.map((product, i) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
                badge={i === 0 ? 'Novidade' : undefined}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── PROMOTIONS (Ex-Novidades) ────────────────────────────────── */}
      <section className="bg-white py-16 border-t border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <div className="w-1 h-6 bg-[var(--color-cta)]" />
                <h2 className="text-4xl text-[var(--color-ink)] uppercase">PROMOÇÕES</h2>
              </div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-muted)] ml-4">
                Aproveite nossas ofertas em itens selecionados
              </p>
            </div>
            <Link
              to="/catalogo"
              className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-cta)] hover:underline flex items-center gap-1"
            >
              Ver Tudo <ArrowRight size={12} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {newArrivals.map((product) => (
              <ProductCard
                key={product.id}
                product={{
                  ...product,
                  oldPrice: product.price * 1.25 // Simulando preço anterior
                }}
                onAddToCart={handleAddToCart}
                badge="Oferta"
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── IMPACT CATEGORIES ────────────────────────────────────────── */}
      <section className="bg-[var(--color-tactical)] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Categoria 1: Tática */}
            <div className="relative h-[480px] group overflow-hidden flex items-end p-8">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                   style={{ backgroundImage: `url(${products[0]?.image})` }} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <div className="relative z-10 w-full animate-in fade-in slide-in-from-bottom-4">
                <span className="text-[var(--color-tactical-muted)] text-[10px] font-black uppercase tracking-[0.3em] mb-2 block">Premium Selection</span>
                <h3 className="text-white text-4xl font-black italic uppercase tracking-tighter mb-6">VESTUÁRIO<br />E ACESSÓRIOS</h3>
                <Link to="/catalogo?cat=Vestuário" className="inline-block bg-white text-[var(--color-ink)] px-8 py-3 text-[10px] font-black uppercase tracking-widest hover:bg-[var(--color-cta)] hover:text-white transition-all shadow-xl">
                  Explorar Agora
                </Link>
              </div>
            </div>

            {/* Categoria 2: Cutelaria */}
            <div className="relative h-[480px] group overflow-hidden flex items-end p-8">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                   style={{ backgroundImage: `url(${products[12]?.image})` }} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <div className="relative z-10 w-full">
                <span className="text-[var(--color-tactical-muted)] text-[10px] font-black uppercase tracking-[0.3em] mb-2 block">Lâminas e Ferramentas</span>
                <h3 className="text-white text-4xl font-black italic uppercase tracking-tighter mb-6">CUTELARIA<br />DE PRECISÃO</h3>
                <Link to="/catalogo?cat=Cutelaria" className="inline-block bg-white text-[var(--color-ink)] px-8 py-3 text-[10px] font-black uppercase tracking-widest hover:bg-[var(--color-cta)] hover:text-white transition-all shadow-xl">
                  Ver Coleção
                </Link>
              </div>
            </div>

            {/* Categoria 3: Camping/Mochilas */}
            <div className="relative h-[480px] group overflow-hidden flex items-end p-8">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                   style={{ backgroundImage: `url(${products[16]?.image})` }} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <div className="relative z-10 w-full">
                <span className="text-[var(--color-tactical-muted)] text-[10px] font-black uppercase tracking-[0.3em] mb-2 block">Exploração Outdoor</span>
                <h3 className="text-white text-4xl font-black italic uppercase tracking-tighter mb-6">AVENTURA E<br />CAMPING</h3>
                <Link to="/catalogo?cat=Camping" className="inline-block bg-white text-[var(--color-ink)] px-8 py-3 text-[10px] font-black uppercase tracking-widest hover:bg-[var(--color-cta)] hover:text-white transition-all shadow-xl">
                  Ver Coleção
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      <QuickSizeModal
        isOpen={sizeModal.isOpen}
        onClose={() => setSizeModal({ isOpen: false, product: null })}
        product={sizeModal.product}
        onConfirm={(size) => {
          adicionarAoCarrinho({ ...sizeModal.product, size });
          toast.success(`${sizeModal.product.name} (${size}) adicionado!`, { icon: '📦' });
        }}
      />
    </div>
  );
};

export default Home;
