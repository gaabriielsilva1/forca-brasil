import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, User, ShoppingCart, X, Menu } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import FBLogo from './FBLogo';

const Navbar = () => {
  const { products, user, profile, cartItems, setSearchTerm } = useShop();
  const [localSearch, setLocalSearch] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const totalItems = cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);

  const handleSearch = (e) => {
    if (e) e.preventDefault();
    if (localSearch.trim()) {
      setSearchTerm(localSearch);
      setSuggestions([]);
      setShowSuggestions(false);
      navigate('/catalogo');
    }
  };

  const handleInputChange = (val) => {
    setLocalSearch(val);
    if (val.trim().length > 1) {
      const filtered = products
        .filter(p => p.name.toLowerCase().includes(val.toLowerCase()))
        .slice(0, 5);
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const selectSuggestion = (name) => {
    setLocalSearch(name);
    setSearchTerm(name);
    setSuggestions([]);
    setShowSuggestions(false);
    navigate('/catalogo');
  };

  return (
    <header className="bg-[var(--color-sage)] border-b border-white/10 sticky top-0 z-50 h-20 flex items-center justify-center relative">
      {/* Container do Conteúdo (Logo e Ícones) */}
      <div className="max-w-7xl mx-auto px-6 w-full flex items-center justify-between pointer-events-none">
        
        {/* Logo (Esquerda) */}
        <Link to="/" className="shrink-0 z-10 transition-transform hover:scale-105 active:scale-95 pointer-events-auto">
          <FBLogo />
        </Link>
        
        {/* Busca e Ícones (Direita) - pointer-events-auto para interagir */}
        <div className="flex items-center gap-6 z-10 pointer-events-auto">
          {/* Busca Permanente */}
          <form onSubmit={handleSearch} className="hidden lg:flex items-center relative group">
            <Search size={16} className="absolute left-3 text-gray-400 group-focus-within:text-[var(--color-cta)] transition-colors z-20" />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => handleInputChange(e.target.value)}
              onFocus={() => localSearch.length > 1 && setShowSuggestions(true)}
              placeholder="O QUE VOCÊ PROCURA?"
              className="bg-white border border-gray-200 pl-10 pr-4 py-2 text-[10px] font-black uppercase tracking-widest text-[var(--color-ink)] w-48 focus:w-64 outline-none transition-all placeholder:text-gray-400 shadow-sm"
            />
            
            {/* Suggestions Dropdown */}
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 bg-white border border-gray-100 shadow-xl mt-1 py-2 z-50 animate-in fade-in slide-in-from-top-2">
                {suggestions.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => selectSuggestion(p.name)}
                    className="w-full text-left px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-[var(--color-ink)] hover:bg-gray-50 hover:text-[var(--color-cta)] transition-colors border-b border-gray-50 last:border-0"
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            )}
          </form>

          <div className="flex items-center gap-4">
            <Link to={user ? "/perfil" : "/login"} className="text-white hover:text-[var(--color-cta)] transition-all flex items-center gap-2 group">
              <User size={20} strokeWidth={2.5} className="group-hover:scale-110" />
              {user && profile && (
                <span className="hidden xl:block text-[10px] font-black uppercase tracking-widest truncate max-w-[80px]">
                  {profile.full_name?.split(' ')[0] || 'Operador'}
                </span>
              )}
            </Link>

            <Link to="/carrinho" className="relative text-white hover:text-[var(--color-cta)] transition-colors transform hover:scale-110 active:scale-90">
              <ShoppingCart size={20} strokeWidth={2.5} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-[var(--color-cta)] text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-[var(--color-sage)] shadow-lg animate-bounce">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>

          <button className="md:hidden text-white pointer-events-auto" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Nav Links (Centralizado no meio real da TELA) */}
      <nav className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 hidden md:flex items-center gap-10">
        <Link
          to="/"
          className="text-[12px] font-black uppercase tracking-[0.2em] text-white hover:text-[var(--color-cta)] transition-colors py-2"
        >
          Home
        </Link>
        <Link
          to="/catalogo"
          className="text-[12px] font-black uppercase tracking-[0.2em] text-white hover:text-[var(--color-cta)] transition-colors py-2"
        >
          Loja
        </Link>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[var(--color-sage)] border-t border-white/10 px-6 py-4 flex flex-col gap-4">
          <Link to="/" onClick={() => setMenuOpen(false)} className="text-[11px] font-bold uppercase tracking-widest text-white">Home</Link>
          <Link to="/catalogo" onClick={() => setMenuOpen(false)} className="text-[11px] font-bold uppercase tracking-widest text-white">Loja</Link>
          {/* Busca Mobile Adaptada */}
          <form onSubmit={handleSearch} className="flex h-10 relative mt-2">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => handleInputChange(e.target.value)}
              placeholder="BUSCAR NO SITE..."
              className="w-full bg-white border-none pl-10 pr-4 text-[10px] font-black uppercase tracking-widest text-[var(--color-ink)] outline-none"
            />
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-xl py-2 z-50">
                {suggestions.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => { selectSuggestion(p.name); setMenuOpen(false); }}
                    className="w-full text-left px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-[var(--color-ink)] border-b border-gray-50 last:border-0"
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            )}
          </form>
        </div>
      )}
    </header>
  );
};

export default Navbar;
