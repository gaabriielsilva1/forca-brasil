import React, { useState, useMemo, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { ChevronDown, Grid, List, ShoppingCart, Star } from 'lucide-react';
import { useLocation, Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import QuickSizeModal from '../components/QuickSizeModal';
import { ProductSkeleton } from '../components/Skeleton';

// ─── Reusable Product Card ────────────────────────────────────────────────────
const CatalogCard = ({ product, onAddToCart, viewMode = 'grid' }) => {
  const isList = viewMode === 'list';

  return (
    <div className={`bg-white border border-[var(--color-border)] group flex ${isList ? 'flex-row h-48' : 'flex-col'}`}>
      <Link 
        to={`/produto/${product.id}`} 
        className={`relative overflow-hidden bg-[var(--color-cream)] flex items-center justify-center p-4 transition-all duration-500 ${isList ? 'w-48 h-full shrink-0' : 'aspect-[4/5] w-full'}`}
      >
        {product.isNew && (
          <span className="absolute top-3 left-3 bg-[var(--color-cta)] text-white text-[9px] font-bold px-2 py-0.5 uppercase tracking-widest z-10">Novidade</span>
        )}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </Link>
      <div className="p-6 flex flex-col flex-1">
        <div className="flex justify-between items-start">
          <Link to={`/produto/${product.id}`}>
            <h3 className="text-base md:text-xl font-bold uppercase text-[var(--color-ink)] leading-tight hover:text-[var(--color-cta)] transition-colors line-clamp-2">
              {product.name}
            </h3>
          </Link>
          <span className="font-heading text-2xl text-[var(--color-cta)] ml-4 shrink-0">
            R$ {product.price.toFixed(2).replace('.', ',')}
          </span>
        </div>

        {/* Avaliações */}
        <div className="flex items-center gap-1 mt-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={10} className={i < 4 ? 'fill-amber-400 text-amber-400' : 'fill-gray-200 text-gray-200'} />
          ))}
          <span className="text-[10px] text-[var(--color-muted)] ml-1">(128 avaliações)</span>
        </div>

        {isList && (
           <p className="text-xs text-[var(--color-muted)] mt-4 line-clamp-2 hidden md:block">
             {product.description || "Equipamento de alta performance testado em condições extremas para máxima durabilidade."}
           </p>
        )}

        <div className="mt-auto flex justify-end">
          <button
            onClick={() => onAddToCart(product)}
            className={`bg-[var(--color-ink)] text-white text-[11px] font-bold uppercase tracking-widest hover:bg-[var(--color-cta)] transition-colors flex items-center justify-center gap-2 ${isList ? 'px-8 py-3' : 'w-full mt-4 py-2.5'}`}
          >
            <ShoppingCart size={13} />
            {isList ? 'Adicionar ao Carrinho' : 'Adicionar'}
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── Filter Group ──────────────────────────────────────────────────────────
const FilterGroup = ({ label, children }) => {
  const [open, setOpen] = useState(true);
  return (
    <div className="border-b border-[var(--color-border)] py-4">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full text-[12px] font-bold uppercase tracking-widest text-[var(--color-ink)] hover:text-[var(--color-cta)] transition-colors"
      >
        <div className="flex items-center gap-2">
          {label}
        </div>
        <ChevronDown size={14} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <div className="mt-3">{children}</div>}
    </div>
  );
};

// ─── Catalog Page ─────────────────────────────────────────────────────────────
const Catalog = () => {
  const { products, loading: contextLoading, adicionarAoCarrinho, searchTerm, setSearchTerm } = useShop();
  const location = useLocation();
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSubCategory, setSelectedSubCategory] = useState('');
  const [maxPrice, setMaxPrice] = useState(1000);
  const [showOnlyControlled, setShowOnlyControlled] = useState(false);
  const [hideControlled, setHideControlled] = useState(false);
  const [sortOrder, setSortOrder] = useState('featured');
  const [viewMode, setViewMode] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [sizeModal, setSizeModal] = useState({ isOpen: false, product: null });
  const [isLoading, setIsLoading] = useState(true);

  const ITEMS_PER_PAGE = 12;

  const categoryConfig = {
    'Vestuário':    ['Camisetas', 'Calças', 'Jaquetas', 'Luvas'],
    'Cutelaria':    ['Facas', 'Canivetes', 'Machados', 'Afiadores'],
    'Equipamentos': ['Lanternas', 'Cordas', 'Algemas', 'Rádios'],
    'Calçados':     ['Botas', 'Meias', 'Palmilhas'],
    'Mochilas':     ['Assault', 'Cargueiras', 'Hidratação'],
    'Acessórios':   ['Bonés', 'Cintos', 'Patchs', 'Relógios'],
    'Camping':      ['Barracas', 'Sacos de Dormir', 'Fogareiros'],
  };
  const categories = Object.keys(categoryConfig);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const cat = params.get('cat');
    const catMap = { 'Vestuario': 'Vestuário', 'Cutelaria': 'Cutelaria', 'Equipamentos': 'Equipamentos', 'Calcados': 'Calçados', 'Mochilas': 'Mochilas', 'Acessorios': 'Acessórios', 'Camping': 'Camping' };
    if (cat) setSelectedCategory(catMap[cat] || '');
    const sub = params.get('sub');
    if (sub) setSelectedSubCategory(sub);
    setCurrentPage(1);
  }, [location]);

  const clearFilters = () => {
    setSelectedCategory(''); setSelectedSubCategory('');
    setMaxPrice(1000); setShowOnlyControlled(false);
    setHideControlled(false); setSearchTerm(''); setSortOrder('featured');
    setCurrentPage(1);
  };

  const filteredProducts = useMemo(() => {
    let result = products.filter(p => {
      const matchSearch = !searchTerm || p.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchCat    = !selectedCategory || p.category === selectedCategory;
      const matchSub    = !selectedSubCategory || p.subCategory === selectedSubCategory;
      const matchPrice  = p.price <= maxPrice;
      const matchPCE    = (!showOnlyControlled || p.isControlled) && (!hideControlled || !p.isControlled);
      return matchSearch && matchCat && matchSub && matchPrice && matchPCE;
    });
    if (sortOrder === 'price-low')  result.sort((a, b) => a.price - b.price);
    if (sortOrder === 'price-high') result.sort((a, b) => b.price - a.price);
    if (sortOrder === 'name-az')    result.sort((a, b) => a.name.localeCompare(b.name));
    if (sortOrder === 'name-za')    result.sort((a, b) => b.name.localeCompare(a.name));
    return result;
  }, [products, selectedCategory, selectedSubCategory, maxPrice, searchTerm, showOnlyControlled, hideControlled, sortOrder]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const currentProducts = filteredProducts.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, selectedSubCategory, searchTerm, maxPrice, showOnlyControlled, hideControlled]);

  // Sincroniza o loading local com o loading do contexto
  useEffect(() => {
    if (!contextLoading) {
      const t = setTimeout(() => setIsLoading(false), 300);
      return () => clearTimeout(t);
    } else {
      setIsLoading(true);
    }
  }, [contextLoading]);

  const handleAddToCart = (product) => {
    if (product.sizes) {
      setSizeModal({ isOpen: true, product });
    } else {
      adicionarAoCarrinho(product);
      toast.success(`${product.name} adicionado!`, { icon: '📦' });
    }
  };

  return (
    <>
    <div className="bg-[var(--color-cream)] min-h-screen">

      {/* Page Header */}
      <div className="bg-white border-b border-[var(--color-border)] px-6 py-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl md:text-7xl text-[var(--color-ink)] font-bebas italic uppercase tracking-tighter">Nosso Catálogo</h1>
          <div className="flex items-center gap-4 mt-2">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[var(--color-muted)]">
              Exibindo {filteredProducts.length} Unidades
            </p>
            <span className="text-[var(--color-muted)]">•</span>
            <p className="text-[11px] font-bold uppercase tracking-widest text-[var(--color-muted)]">
              Ordenar por: Popularidade
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row gap-8">

        {/* ── SIDEBAR ────────────────────────────────────────────────────── */}
        <aside className="w-full md:w-52 flex-shrink-0">
          <div className="sticky top-32">

            <p className="text-[11px] font-bold uppercase tracking-widest text-[var(--color-ink)] mb-1">FILTROS</p>
            <p className="text-[9px] font-bold uppercase tracking-widest text-[var(--color-cta)] mb-4">Escolha os parâmetros</p>

            {/* Categories */}
            <FilterGroup label="Categorias">
              <button
                onClick={() => { setSelectedCategory(''); setSelectedSubCategory(''); }}
                className={`block w-full text-left text-[12px] font-bold uppercase tracking-widest py-1 transition-colors ${selectedCategory === '' ? 'text-[var(--color-cta)]' : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]'}`}
              >
                Tudo
              </button>
              {categories.map(cat => {
                const isExpanded = selectedCategory === cat;
                return (
                  <div key={cat} className="mt-1">
                    <div className="flex items-center justify-between group">
                      <button
                        onClick={() => { setSelectedCategory(cat); setSelectedSubCategory(''); }}
                        className={`text-left text-[12px] font-bold uppercase tracking-widest py-1 transition-colors flex-1 ${isExpanded ? 'text-[var(--color-ink)]' : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]'}`}
                      >
                        {cat}
                      </button>
                      <button 
                        onClick={() => { setSelectedCategory(isExpanded ? '' : cat); setSelectedSubCategory(''); }}
                        className={`p-1 text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                      >
                        <ChevronDown size={14} />
                      </button>
                    </div>
                    {isExpanded && (
                      <div className="ml-3 border-l border-[var(--color-border)] pl-3 space-y-1 mt-1 animate-in fade-in slide-in-from-top-1 duration-300">
                        {categoryConfig[cat].map(sub => (
                          <button
                            key={sub}
                            onClick={() => setSelectedSubCategory(sub === selectedSubCategory ? '' : sub)}
                            className={`block w-full text-left text-[11px] font-bold uppercase tracking-widest py-0.5 transition-colors ${selectedSubCategory === sub ? 'text-[var(--color-cta)]' : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]'}`}
                          >
                            {sub}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </FilterGroup>

            {/* Price Range */}
            <FilterGroup label="Faixa de Preço">
              <div className="px-1">
                <input
                  type="range" min="0" max="1000" step="10" value={maxPrice}
                  onChange={e => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[var(--color-cta)] h-1 cursor-pointer mb-2"
                />
                <div className="flex justify-between text-[10px] font-bold text-[var(--color-muted)] uppercase">
                  <span>R$ 0</span>
                  <span className="text-[var(--color-ink)]">R$ {maxPrice}</span>
                </div>
              </div>
            </FilterGroup>

            {/* PCE / Documentação */}
            <FilterGroup label="Documentação">
              <label className="flex items-center gap-2 cursor-pointer mb-2">
                <input type="checkbox" checked={showOnlyControlled} onChange={() => { setShowOnlyControlled(!showOnlyControlled); if (!showOnlyControlled) setHideControlled(false); }} className="w-3.5 h-3.5 accent-[var(--color-cta)]" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-muted)]">Requer Documentação</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={hideControlled} onChange={() => { setHideControlled(!hideControlled); if (!hideControlled) setShowOnlyControlled(false); }} className="w-3.5 h-3.5 accent-[var(--color-ink)]" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-muted)]">Dispensa Documentação</span>
              </label>
            </FilterGroup>

            {/* Apply / Clear */}
            <button
              onClick={clearFilters}
              className="mt-4 w-full bg-[var(--color-cta)] text-white text-[11px] font-black uppercase tracking-[0.2em] py-3 hover:bg-[var(--color-cta-hover)] transition-all transform active:scale-95 shadow-lg shadow-[var(--color-cta)]/20"
            >
              Aplicar Filtros
            </button>
          </div>
        </aside>

        {/* ── PRODUCT GRID ───────────────────────────────────────────────── */}
        <main className="flex-1">
          {/* Toolbar */}
          <div className="flex items-center justify-between mb-6">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[var(--color-muted)]">
              {filteredProducts.length} produtos
            </span>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-[var(--color-muted)]">
                Ordenar:
                <select
                  value={sortOrder}
                  onChange={e => setSortOrder(e.target.value)}
                  className="bg-transparent text-[var(--color-ink)] font-bold outline-none cursor-pointer"
                >
                  <option value="featured">Destaques</option>
                  <option value="price-low">Menor Preço</option>
                  <option value="price-high">Maior Preço</option>
                  <option value="name-az">Nome (A-Z)</option>
                  <option value="name-za">Nome (Z-A)</option>
                </select>
              </div>
              <div className="flex gap-1">
                <button onClick={() => setViewMode('grid')} className={`p-1.5 ${viewMode === 'grid' ? 'bg-[var(--color-ink)] text-white' : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]'}`}>
                  <Grid size={14} />
                </button>
                <button onClick={() => setViewMode('list')} className={`p-1.5 ${viewMode === 'list' ? 'bg-[var(--color-ink)] text-white' : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]'}`}>
                  <List size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* Products */}
          <div className={`grid gap-4 ${viewMode === 'grid' ? 'grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'}`}>
            {isLoading
              ? [...Array(8)].map((_, i) => <ProductSkeleton key={i} />)
              : filteredProducts.length === 0
                ? (
                  <div className="col-span-full text-center py-24">
                    <p className="text-2xl text-[var(--color-ink)] mb-4">Nenhum produto encontrado</p>
                    <button onClick={clearFilters} className="bg-[var(--color-cta)] text-white px-6 py-2.5 text-[11px] font-bold uppercase tracking-widest hover:bg-[var(--color-cta-hover)] transition-colors">
                      Limpar Filtros
                    </button>
                  </div>
                )
                : currentProducts.map(product => (
                  <CatalogCard key={product.id} product={product} onAddToCart={handleAddToCart} viewMode={viewMode} />
                ))
            }
          </div>

          {/* Pagination */}
          {!isLoading && totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-10">
              <button
                disabled={currentPage === 1}
                onClick={() => { setCurrentPage(prev => prev - 1); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest border transition-colors ${
                  currentPage === 1 
                    ? 'border-gray-100 text-gray-300 cursor-not-allowed' 
                    : 'border-[var(--color-border)] text-[var(--color-muted)] hover:border-[var(--color-ink)] hover:text-[var(--color-ink)]'
                }`}
              >
                Anterior
              </button>

              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setCurrentPage(i + 1); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className={`w-10 h-10 text-[10px] font-bold uppercase tracking-widest border transition-colors ${
                    currentPage === i + 1
                      ? 'bg-[var(--color-ink)] text-white border-[var(--color-ink)] shadow-lg'
                      : 'border-[var(--color-border)] text-[var(--color-muted)] hover:border-[var(--color-ink)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  {i + 1}
                </button>
              ))}

              <button
                disabled={currentPage === totalPages}
                onClick={() => { setCurrentPage(prev => prev + 1); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest border transition-colors ${
                  currentPage === totalPages 
                    ? 'border-gray-100 text-gray-300 cursor-not-allowed' 
                    : 'border-[var(--color-border)] text-[var(--color-muted)] hover:border-[var(--color-ink)] hover:text-[var(--color-ink)]'
                }`}
              >
                Próximo
              </button>
            </div>
          )}

        </main>
      </div>
    </div>

    <QuickSizeModal
      isOpen={sizeModal.isOpen}
      onClose={() => setSizeModal({ isOpen: false, product: null })}
      product={sizeModal.product}
      onConfirm={(size) => {
        adicionarAoCarrinho({ ...sizeModal.product, size });
        toast.success(`${sizeModal.product.name} (${size}) adicionado!`, { icon: '📦' });
      }}
    />
    </>
  );
};

export default Catalog;
