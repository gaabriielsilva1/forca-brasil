import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Search, Menu, X, Crosshair, ChevronDown, ChevronRight } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { mockData } from '../data/mockData';

const categories = [
  { name: 'Vestuário', path: '/catalogo?cat=Vestuario', sub: ['Camisetas', 'Calças', 'Jaquetas', 'Luvas'] },
  { name: 'Cutelaria', path: '/catalogo?cat=Cutelaria', sub: ['Facas', 'Canivetes', 'Machados', 'Afiadores'] },
  { name: 'Equipamentos', path: '/catalogo?cat=Equipamentos', sub: ['Lanternas', 'Cordas', 'Algemas', 'Rádios'] },
  { name: 'Calçados', path: '/catalogo?cat=Calcados', sub: ['Botas', 'Meias', 'Palmilhas'] },
  { name: 'Mochilas', path: '/catalogo?cat=Mochilas', sub: ['Assault', 'Cargueiras', 'Hidratação'] },
  { name: 'Acessórios', path: '/catalogo?cat=Acessorios', sub: ['Bonés', 'Cintos', 'Patchs', 'Relógios'] },
  { name: 'Camping', path: '/catalogo?cat=Camping', sub: ['Barracas', 'Sacos de Dormir', 'Fogareiros'] },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const searchRef = useRef(null);
  
  const { cartCount, setSearchTerm } = useShop();
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setLocalSearch(value);
    
    if (value.trim().length > 0) {
      const filtered = mockData.filter(item => 
        item.name.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filtered);
      setIsSearchOpen(true);
    } else {
      setSuggestions([]);
      setIsSearchOpen(false);
    }
  };

  const executeSearch = (term) => {
    setSearchTerm(term);
    setIsSearchOpen(false);
    setLocalSearch('');
    navigate('/catalogo');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (localSearch.trim()) {
      executeSearch(localSearch);
    }
  };

  return (
    <header className="bg-[#000000] text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <Crosshair className="text-superficie" size={32} />
            <div className="flex flex-col">
              <span className="text-2xl font-black leading-none text-superficie">FORÇA BRASIL</span>
            </div>
          </Link>

          {/* Search Bar - Hidden on mobile */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8 relative" ref={searchRef}>
            <form onSubmit={handleSearchSubmit} className="flex w-full bg-white rounded-md overflow-hidden">
              <input 
                type="text" 
                placeholder="Busque por equipamentos..." 
                className="w-full px-4 py-2 text-gray-800 outline-none"
                value={localSearch}
                onChange={handleSearchChange}
                onFocus={() => localSearch.trim() && setIsSearchOpen(true)}
              />
              <button type="submit" className="px-4 text-militar hover:text-escarlate transition-colors" aria-label="Executar busca">
                <Search size={20} />
              </button>
            </form>
            
            {/* Autocomplete Dropdown */}
            {isSearchOpen && suggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 bg-white text-gray-800 mt-1 rounded-md shadow-lg overflow-hidden border border-gray-200">
                {suggestions.map(item => (
                  <div 
                    key={item.id} 
                    className="px-4 py-3 hover:bg-gray-100 cursor-pointer flex items-center gap-2 border-b border-gray-100 last:border-none"
                    onClick={() => executeSearch(item.name)}
                  >
                    <Search size={14} className="text-gray-400" />
                    <span className="text-sm font-medium">{item.name}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Desktop Nav Links & Actions */}
          <div className="hidden md:flex items-center gap-6">
            <nav className="flex gap-6 font-semibold uppercase text-sm mr-4">
              <Link to="/" className="hover:text-militar transition-colors">Início</Link>
              <Link to="/catalogo" className="hover:text-militar transition-colors">Catálogo</Link>
            </nav>
            
            <Link to="/login" className="flex items-center gap-2 hover:text-militar transition-colors">
              <User size={24} />
              <span className="text-sm font-semibold uppercase">Login</span>
            </Link>
            
            <Link to="/carrinho" className="relative flex items-center hover:text-militar transition-colors">
              <ShoppingCart size={24} />
              <div className="absolute -top-2 -right-2 bg-escarlate text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </div>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <Link to="/carrinho" className="relative flex items-center hover:text-militar transition-colors">
              <ShoppingCart size={24} />
              <div className="absolute -top-2 -right-2 bg-escarlate text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </div>
            </Link>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className="text-white"
              aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
              title={isMenuOpen ? "Fechar menu" : "Abrir menu"}
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
        
        {/* Mobile Search Bar */}
        <div className="md:hidden pb-4" ref={searchRef}>
            <form onSubmit={handleSearchSubmit} className="flex w-full bg-white rounded-sm overflow-hidden border border-gray-200 relative">
              <input 
                type="text" 
                placeholder="O que você procura?" 
                className="w-full px-3 py-2 text-gray-800 outline-none text-sm"
                value={localSearch}
                onChange={handleSearchChange}
                onFocus={() => localSearch.trim() && setIsSearchOpen(true)}
              />
              <button type="submit" className="px-3 text-militar hover:text-escarlate" aria-label="Executar busca">
                <Search size={18} />
              </button>
            </form>
            {/* Mobile Autocomplete Dropdown */}
            {isSearchOpen && suggestions.length > 0 && (
              <div className="absolute left-0 right-0 bg-white text-gray-800 mt-1 rounded-sm shadow-xl overflow-hidden border border-gray-200 z-50 ml-4 mr-4">
                {suggestions.map(item => (
                  <div 
                    key={item.id} 
                    className="px-3 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2 border-b border-gray-100 text-sm"
                    onClick={() => executeSearch(item.name)}
                  >
                    <Search size={12} className="text-gray-400" />
                    <span>{item.name}</span>
                  </div>
                ))}
              </div>
            )}
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#000000] border-t border-gray-800 absolute top-full left-0 right-0 z-50">
          <div className="flex flex-col px-4 py-4 space-y-1 max-h-[70vh] overflow-y-auto">
            <Link to="/" onClick={() => setIsMenuOpen(false)} className="py-3 font-black uppercase text-xs border-b border-gray-900 text-superficie">Início</Link>
            <Link to="/catalogo" onClick={() => setIsMenuOpen(false)} className="py-3 font-black uppercase text-xs border-b border-gray-900 text-superficie">Catálogo Geral</Link>
            <Link to="/login" onClick={() => setIsMenuOpen(false)} className="py-3 font-black uppercase text-xs border-b border-gray-900 text-superficie mb-4">Login / Minha Conta</Link>
            
            <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest pt-4 block">Departamentos</span>
            {categories.map(cat => (
              <div key={cat.name} className="flex flex-col">
                <Link 
                  to={cat.path} 
                  onClick={() => setIsMenuOpen(false)}
                  className="py-3 font-bold uppercase text-[11px] text-gray-300 border-b border-gray-900 flex justify-between items-center"
                >
                  {cat.name}
                  <ChevronRight size={14} className="text-militar" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Category Bar - Visible on all pages */}
      <div className="bg-white border-b border-gray-200 hidden md:block">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-center h-10">
            <nav className="flex gap-6 h-full items-center">
              <Link 
                to="/catalogo" 
                className="text-escarlate hover:text-black font-black text-[11px] uppercase tracking-tighter transition-colors border-r border-gray-200 pr-6 mr-2 h-6 flex items-center"
              >
                Todos os Departamentos
              </Link>
              {categories.map(cat => (
                <div key={cat.name} className="relative group h-full flex items-center">
                  <Link 
                    to={cat.path} 
                    className="text-gray-600 hover:text-militar font-bold text-[10px] uppercase tracking-wider transition-colors flex items-center gap-1 h-full px-1"
                  >
                    {cat.name}
                    <ChevronDown size={10} className="group-hover:rotate-180 transition-transform" />
                  </Link>
                  
                  {/* Dropdown Options */}
                  <div className="absolute top-full left-0 w-48 bg-white border border-gray-100 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 py-2 translate-y-2 group-hover:translate-y-0">
                    {cat.sub.map(subItem => (
                      <Link 
                        key={subItem} 
                        to={`${cat.path}&sub=${subItem}`} 
                        className="block px-4 py-2 text-[10px] font-bold text-gray-600 hover:bg-superficie hover:text-militar uppercase tracking-widest border-l-2 border-transparent hover:border-militar transition-all"
                      >
                        {subItem}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
