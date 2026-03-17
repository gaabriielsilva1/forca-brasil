import React, { useState, useMemo, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { mockData } from '../data/mockData';
import { Filter, XCircle, ShoppingBag, ChevronRight } from 'lucide-react';
import { useLocation, Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import QuickSizeModal from '../components/QuickSizeModal';
import { ProductSkeleton } from '../components/Skeleton';

const Catalog = () => {
  const { adicionarAoCarrinho, searchTerm, setSearchTerm } = useShop();
  const location = useLocation();
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSubCategory, setSelectedSubCategory] = useState('');
  const [maxPrice, setMaxPrice] = useState(1000);
  const [sizeModal, setSizeModal] = useState({ isOpen: false, product: null });
  const [isLoading, setIsLoading] = useState(true);
  
  const categoryConfig = {
    'Vestuário': ['Camisetas', 'Calças', 'Jaquetas', 'Luvas'],
    'Cutelaria': ['Facas', 'Canivetes', 'Machados', 'Afiadores'],
    'Equipamentos': ['Lanternas', 'Cordas', 'Algemas', 'Rádios'],
    'Calçados': ['Botas', 'Meias', 'Palmilhas'],
    'Mochilas': ['Assault', 'Cargueiras', 'Hidratação'],
    'Acessórios': ['Bonés', 'Cintos', 'Patchs', 'Relógios'],
    'Camping': ['Barracas', 'Sacos de Dormir', 'Fogareiros'],
  };

  // Update category if coming from homepage link
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const cat = params.get('cat');
    const sub = params.get('sub');

    if (cat) {
      const catMap = {
        'Vestuario': 'Vestuário',
        'Cutelaria': 'Cutelaria',
        'Equipamentos': 'Equipamentos',
        'Calcados': 'Calçados',
        'Mochilas': 'Mochilas',
        'Acessorios': 'Acessórios',
        'Camping': 'Camping'
      };
      setSelectedCategory(catMap[cat] || '');
    }
    if (sub) {
      setSelectedSubCategory(sub);
    }
  }, [location]);

  const clearFilters = () => {
    setSelectedCategory('');
    setSelectedSubCategory('');
    setMaxPrice(1000);
    setSearchTerm('');
  };

  const filteredProducts = useMemo(() => {
    return mockData.filter(product => {
      const matchSearch = searchTerm === '' || product.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchCat = selectedCategory === '' || product.category === selectedCategory;
      const matchSub = selectedSubCategory === '' || product.subCategory === selectedSubCategory;
      const matchPrice = product.price <= maxPrice;
      return matchSearch && matchCat && matchSub && matchPrice;
    });
  }, [selectedCategory, selectedSubCategory, maxPrice, searchTerm]);

  // Simulação de carregamento para demonstrar os Skeletons
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, [selectedCategory, selectedSubCategory, searchTerm]);

  const categories = Object.keys(categoryConfig);

  return (
    <>
    <div className="bg-white flex-1 py-10">
      <div className="max-w-[1400px] mx-auto px-4 flex flex-col md:flex-row gap-12">
        
        {/* Sidebar - Clean List Style with Subs */}
        <aside className="w-full md:w-56 flex-shrink-0">
          <div className="sticky top-28">
            <h2 className="text-sm font-black text-gray-900 uppercase mb-6 tracking-widest border-b border-gray-100 pb-2">
              Categorias
            </h2>
            
            <div className="space-y-4">
              <button 
                onClick={() => { setSelectedCategory(''); setSelectedSubCategory(''); }}
                className={`block w-full text-left text-[11px] font-bold uppercase tracking-widest transition-colors ${selectedCategory === '' ? 'text-escarlate' : 'text-gray-500 hover:text-militar'}`}
              >
                Todas as Categorias
              </button>
              
              {categories.map(cat => (
                <div key={cat} className="space-y-3">
                  <button 
                    onClick={() => { setSelectedCategory(cat); setSelectedSubCategory(''); }}
                    className={`block w-full text-left text-[11px] font-bold uppercase tracking-widest transition-colors ${selectedCategory === cat ? 'text-escarlate' : 'text-gray-500 hover:text-militar'}`}
                  >
                    {cat}
                  </button>
                  
                  {/* Subcategories visible only when parent is selected */}
                  {selectedCategory === cat && (
                    <div className="ml-4 space-y-2 border-l border-gray-100 pl-4 py-1">
                      {categoryConfig[cat].map(sub => (
                        <button
                          key={sub}
                          onClick={() => setSelectedSubCategory(sub)}
                          className={`block w-full text-left text-[10px] font-bold uppercase tracking-widest transition-colors ${selectedSubCategory === sub ? 'text-militar' : 'text-gray-400 hover:text-militar'}`}
                        >
                          {sub}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-12">
              <h2 className="text-sm font-black text-gray-900 uppercase mb-6 tracking-widest border-b border-gray-100 pb-2">
                Filtrar por Preço
              </h2>
              <div className="px-1">
                <input 
                  type="range" 
                  min="0" 
                  max="1000" 
                  step="10" 
                  value={maxPrice} 
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-escarlate h-1 bg-gray-100 rounded-none appearance-none cursor-pointer mb-2"
                />
                <div className="flex justify-between text-[10px] font-bold text-gray-400 uppercase tracking-tighter">
                  <span>R$ 0</span>
                  <span className="text-militar">Até R$ {maxPrice.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {(selectedCategory || maxPrice < 1000 || searchTerm) && (
              <button 
                onClick={clearFilters} 
                className="mt-10 w-full flex items-center justify-center gap-2 text-[10px] font-black text-gray-400 hover:text-escarlate transition-colors uppercase tracking-widest border border-gray-200 py-3 rounded-none"
              >
                <XCircle size={14} /> Limpar Filtros
              </button>
            )}
          </div>
        </aside>

        {/* Content */}
        <main className="flex-1">
          <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-4">
             <span className="text-gray-400 font-bold text-[10px] uppercase tracking-widest">
               {searchTerm && <strong className="text-militar">Resultado para: "{searchTerm}" <span className="mx-2">|</span> </strong>}
               {filteredProducts.length} itens encontrados
             </span>
             <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
               Ordenar por: <span className="text-gray-800 cursor-pointer hover:text-militar ml-1">Destaques</span>
             </div>
          </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {isLoading ? (
                [...Array(6)].map((_, i) => <ProductSkeleton key={i} />)
              ) : filteredProducts.length === 0 ? (
                <div className="col-span-full bg-white p-16 text-center rounded-sm shadow-sm border border-gray-200 flex flex-col items-center">
                   <div className="w-24 h-24 bg-superficie rounded-full flex items-center justify-center mb-6">
                     <ShoppingBag size={40} className="text-gray-400" />
                   </div>
                   <h3 className="text-2xl font-black text-gray-800 mb-2 uppercase">Nenhum produto encontrado</h3>
                   <p className="text-gray-500 mb-8 font-medium">Não temos produtos com esse filtro no momento.</p>
                   <button onClick={clearFilters} className="px-8 py-3 bg-militar text-white font-bold rounded-sm hover:bg-[#2c3a26] transition-colors uppercase tracking-wider shadow-md">Limpar todos os filtros</button>
                </div>
              ) : (
                filteredProducts.map(product => (
                  <div key={product.id} className="bg-white rounded-sm shadow-sm border border-gray-200 overflow-hidden flex flex-col group hover:border-militar transition-colors">
                    <Link to={`/produto/${product.id}`} className="relative h-56 overflow-hidden bg-gray-50 border-b border-gray-100 flex items-center justify-center p-6">
                       <img src={product.image} alt={product.name} className="object-cover h-full w-full group-hover:scale-110 transition-transform duration-500" />
                    </Link>
                    <div className="p-5 flex flex-col flex-1">
                      <Link to={`/produto/${product.id}`} className="block">
                        <h3 className="font-bold text-gray-900 mb-2 leading-tight flex-1 text-lg group-hover:text-militar transition-colors">{product.name}</h3>
                      </Link>
                      <p className="text-sm text-gray-500 mb-6 line-clamp-2 font-medium">{product.description}</p>
                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                        <span className="text-2xl font-black text-militar flex-shrink-0">R$<span className="text-xl ml-1">{product.price.toFixed(2)}</span></span>
                        <button 
                          onClick={() => {
                            if (product.sizes) {
                              setSizeModal({ isOpen: true, product: product });
                            } else {
                              adicionarAoCarrinho(product);
                              toast.success(`${product.name} pronto para combate!`, { icon: '📦' });
                            }
                          }}
                          className="bg-escarlate text-white px-4 py-2 text-[10px] font-bold uppercase tracking-widest rounded-none hover:bg-black transition-colors shadow-sm"
                        >
                          Adicionar ao carrinho
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
        </main>

      </div>
    </div>
      <QuickSizeModal 
        isOpen={sizeModal.isOpen} 
        onClose={() => setSizeModal({ isOpen: false, product: null })}
        product={sizeModal.product}
        onConfirm={(size) => {
          adicionarAoCarrinho({ ...sizeModal.product, size });
          toast.success(`${sizeModal.product.name} (${size}) pronto para combate!`, { icon: '📦' });
        }}
      />
    </>
  );
};

export default Catalog;
