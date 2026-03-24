import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { User, MapPin, CreditCard, Bookmark, Info, ShieldCheck, Plus, Check, Edit2, Trash2 } from 'lucide-react';

const Profile = () => {
  const { user, profile, loading: contextLoading, profileLoading, logout, updateProfile, products } = useShop();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('perfil');
  const [addresses, setAddresses] = useState(profile?.address || []);
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [newAddress, setNewAddress] = useState({
    type: 'Residencial', street: '', number: '', complement: '', neighborhood: '', city: '', state: '', zip: ''
  });

  // Wishlist States
  const [wishlists, setWishlists] = useState(profile?.wishlists || []);
  const [isCreatingList, setIsCreatingList] = useState(false);
  const [newListName, setNewListName] = useState('');
  const [isAddingItems, setIsAddingItems] = useState(false);
  const [activeListIndex, setActiveListIndex] = useState(null);
  const [wishlistSearch, setWishlistSearch] = useState('');

  const handleAddAddress = async (e) => {
    e.preventDefault();
    let updated;
    if (newAddress.id) {
      // Edição
      updated = addresses.map(addr => addr.id === newAddress.id ? newAddress : addr);
    } else {
      // Novo
      updated = [...addresses, { ...newAddress, id: Date.now(), isDefault: addresses.length === 0 }];
    }
    await updateProfile({ address: updated });
    setAddresses(updated);
    setIsAddingAddress(false);
    setNewAddress({ type: 'Residencial', street: '', number: '', complement: '', neighborhood: '', city: '', state: '', zip: '' });
  };

  const handleEdit = (addr) => {
    setNewAddress(addr);
    setIsAddingAddress(true);
  };

  const handleDelete = async (id) => {
    if (confirm("Tem certeza que deseja excluir este endereço?")) {
      const updated = addresses.filter(addr => addr.id !== id);
      // Se deletar o padrão, define o primeiro que sobrou como padrão
      if (updated.length > 0 && !updated.find(a => a.isDefault)) {
        updated[0].isDefault = true;
      }
      await updateProfile({ address: updated });
      setAddresses(updated);
    }
  };

  const handleCepBlur = async (e) => {
    const cep = e.target.value.replace(/\D/g, '');
    if (cep.length === 8) {
      try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await response.json();
        if (!data.erro) {
          setNewAddress(prev => ({
            ...prev,
            street: data.logradouro,
            neighborhood: data.bairro,
            city: data.localidade,
            state: data.uf,
            zip: data.cep
          }));
        }
      } catch (error) {
        console.error('Error fetching CEP:', error);
      }
    }
  };

  const handleCreateWishlist = async (e) => {
    e.preventDefault();
    if (!newListName.trim()) return;

    const newList = {
      id: Date.now(),
      name: newListName,
      items: [],
      created_at: new Date().toISOString()
    };

    const updated = [...wishlists, newList];
    await updateProfile({ wishlists: updated });
    setWishlists(updated);
    setIsCreatingList(false);
    setNewListName('');
    
    // Auto-open the new list to add items
    setActiveListIndex(updated.length - 1);
    setIsAddingItems(true);
  };

  const handleDeleteWishlist = async (index) => {
    if (confirm("Deseja realmente excluir esta lista operacional?")) {
      const updated = wishlists.filter((_, i) => i !== index);
      await updateProfile({ wishlists: updated });
      setWishlists(updated);
      if (activeListIndex === index) {
        setIsAddingItems(false);
        setActiveListIndex(null);
      }
    }
  };

  const handleToggleItem = async (productId) => {
    if (activeListIndex === null) return;
    
    const updated = [...wishlists];
    const currentList = updated[activeListIndex];
    
    if (currentList.items.includes(productId)) {
      currentList.items = currentList.items.filter(id => id !== productId);
    } else {
      currentList.items.push(productId);
    }
    
    await updateProfile({ wishlists: updated });
    setWishlists(updated);
  };

  const handleSetDefault = async (id) => {
    const updated = addresses.map(addr => ({
      ...addr,
      isDefault: addr.id === id
    }));
    await updateProfile({ address: updated });
    setAddresses(updated);
  };

  useEffect(() => {
    if (profile?.address) setAddresses(profile.address);
    if (profile?.wishlists) setWishlists(profile.wishlists);
  }, [profile]);

  useEffect(() => {
    if (!contextLoading && !user) {
      navigate('/login');
    }
  }, [user, contextLoading, navigate]);

  if (contextLoading || profileLoading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-20 text-center bg-[#f5f2ed]">
        <div className="w-12 h-12 border-4 border-[var(--color-cta)] border-t-transparent rounded-full animate-spin mb-4" />
        <p className="font-space text-[10px] font-bold uppercase tracking-widest text-[#111]">Sincronizando Dados Operacionais...</p>
      </div>
    );
  }
  
  if (!user) return null;

  if (!profile) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-20 text-center bg-[#f5f2ed]">
        <h2 className="text-3xl font-black text-[#111] uppercase mb-4">Perfil não encontrado</h2>
        <p className="text-sm font-bold text-[#111]/60 uppercase mb-8">Ocorreu um erro ao carregar seus dados operacionais.</p>
        <button onClick={logout} className="bg-[var(--color-cta)] text-[#f5f2ed] px-8 py-4 font-space font-bold uppercase tracking-[0.2em] text-[10px]">Encerrar Sessão</button>
      </div>
    );
  }

  const userData = {
    name: profile.full_name || "OPERADOR NÃO IDENTIFICADO",
    id: profile.id.slice(0, 8).toUpperCase(),
    email: user.email,
    phone: profile.phone || "NÃO CADASTRADO",
    rank: "OPERADOR",
    memberSince: profile.created_at 
      ? new Date(profile.created_at).toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' })
      : "RECENTE",
    status: "Ativo"
  };

  return (
    <div className="flex-1 flex max-w-[1920px] mx-auto w-full bg-[#f5f2ed]">
      {/* SideNavBar */}
      <aside className="flex flex-col h-screen sticky top-20 w-64 bg-[#f5f2ed] border-r border-[#111]/5 hidden lg:flex">
        <div className="p-8 pb-4">
          <div className="font-space uppercase tracking-widest text-[10px] font-black text-[#111] opacity-50 mb-1">PAINEL DO OPERADOR</div>
          <div className="font-bebas uppercase tracking-widest text-lg text-[var(--color-cta)]">ID: {userData.id}</div>
        </div>
        <nav className="flex-1 mt-4">
          {[
            { id: 'perfil', label: 'Perfil', icon: User },
            { id: 'enderecos', label: 'Endereços', icon: MapPin },
            { id: 'pagamentos', label: 'Pagamentos', icon: CreditCard },
            { id: 'wishlist', label: 'Lista de Desejos', icon: Bookmark }
          ].map((tab) => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center px-8 py-4 font-bold font-space uppercase tracking-[0.2em] text-[10px] transition-all border-none outline-none ${activeTab === tab.id ? 'bg-[#8a9a7a]/10 text-[var(--color-cta)] border-l-4 border-[var(--color-cta)]' : 'text-[#111] opacity-70 hover:bg-[#8a9a7a]/10'}`}
            >
              <tab.icon className="w-4 h-4 mr-4" /> {tab.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Content Area */}
      <div className="flex-1 px-6 md:px-12 py-12">
        <div className="mb-12">
          <h1 className="font-bebas text-5xl font-black tracking-tight text-[#111] uppercase mb-2">
            {activeTab === 'perfil' && "Meu Perfil"}
            {activeTab === 'enderecos' && "Endereços Operacionais"}
            {activeTab === 'pagamentos' && "Dados de Pagamento"}
            {activeTab === 'wishlist' && "Lista de Desejos"}
          </h1>
          <div className="w-24 h-1 bg-[var(--color-cta)]"></div>
        </div>

        {activeTab === 'perfil' && (
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-12">
            <div className="xl:col-span-3 space-y-12">
              <div className="bg-white p-10 relative border border-[#111]/5 shadow-sm">
                <div className="absolute top-0 right-0 p-4">
                  <span className="text-[10px] font-black tracking-widest text-[#8a9a7a] uppercase bg-[#8a9a7a]/10 px-3 py-1">OPERADOR VALIDADO</span>
                </div>
                
                <h2 className="font-bebas text-2xl font-bold uppercase tracking-wider mb-8 flex items-center text-[#111]">
                  <User className="w-6 h-6 mr-3 text-[var(--color-cta)]" /> Informações Operacionais
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                  <div className="space-y-2">
                    <label className="font-space text-[10px] font-bold uppercase tracking-widest text-[#111] opacity-40">Nome de Registro</label>
                    <p className="font-space text-lg font-bold border-b border-[#111]/10 pb-2 text-[#111] uppercase">{userData.name}</p>
                  </div>
                  <div className="space-y-2">
                    <label className="font-space text-[10px] font-bold uppercase tracking-widest text-[#111] opacity-40">Identificador (UID)</label>
                    <p className="font-space text-lg font-bold border-b border-[#111]/10 pb-2 text-[#111] uppercase">{userData.id}</p>
                  </div>
                  <div className="space-y-2">
                    <label className="font-space text-[10px] font-bold uppercase tracking-widest text-[#111] opacity-40">E-mail Operacional</label>
                    <p className="font-space text-lg font-bold border-b border-[#111]/10 pb-2 text-[#111] lowercase">{userData.email}</p>
                  </div>
                  <div className="space-y-2">
                    <label className="font-space text-[10px] font-bold uppercase tracking-widest text-[#111] opacity-40">Telefone Seguro</label>
                    <p className="font-space text-lg font-bold border-b border-[#111]/10 pb-2 text-[#111] uppercase">{userData.phone}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 mt-12">
                  <button className="bg-[var(--color-cta)] text-[#f5f2ed] px-8 py-4 font-space font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-[#111] transition-all transform hover:-translate-y-0.5 active:scale-95 border-none outline-none">
                    Editar Protocolo
                  </button>
                  <button 
                    onClick={logout}
                    className="bg-transparent border border-[#111]/20 text-[#111] px-8 py-4 font-space font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-[var(--color-cta)] hover:text-white hover:border-[var(--color-cta)] transition-all border-none outline-none"
                  >
                    Encerrar Sessão
                  </button>
                </div>
              </div>

              <div className="bg-[#8a9a7a]/5 p-8 border border-[#8a9a7a]/15">
                <h2 className="font-bebas text-xl font-bold uppercase tracking-wider mb-6 flex items-center text-[#111]">
                  <ShieldCheck className="w-5 h-5 mr-3 text-[var(--color-cta)]" /> Segurança da Conta
                </h2>
                <div className="max-w-2xl grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="font-space text-[9px] font-black uppercase tracking-widest text-[#111] opacity-40 block">Senha Atual</label>
                    <input className="w-full bg-white border border-[#111]/10 focus:border-[var(--color-cta)] px-4 py-3 text-sm outline-none transition-colors" placeholder="••••••••••••" type="password" />
                  </div>
                  <div className="space-y-2">
                    <label className="font-space text-[9px] font-black uppercase tracking-widest text-[#111] opacity-40 block">Nova Senha</label>
                    <input className="w-full bg-white border border-[#111]/10 focus:border-[var(--color-cta)] px-4 py-3 text-sm outline-none transition-colors" type="password" />
                  </div>
                </div>
                <button className="mt-8 bg-transparent border border-[#111]/20 text-[#111] px-6 py-3 font-space font-bold uppercase tracking-[0.2em] text-[9px] hover:bg-[#111] hover:text-white transition-all outline-none">
                  Atualizar Chave de Acesso
                </button>
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-[#8a9a7a]/5 p-8 border border-[#8a9a7a]/15 relative">
                <div className="absolute top-0 right-0 p-4">
                  <Info size={16} className="text-[var(--color-cta)]" />
                </div>
                <p className="font-space text-[10px] font-black uppercase tracking-[0.2em] mb-6 border-b border-[#111]/10 pb-2 text-[#111]">Avisos Operacionais</p>
                <div className="space-y-6">
                  <div>
                    <p className="font-space text-[10px] font-bold uppercase leading-tight tracking-tight text-[#8a9a7a] mb-1">Logística de Entrega</p>
                    <p className="font-space text-[11px] font-bold uppercase leading-relaxed text-[#111]/70">Nenhuma remessa ativa no momento.</p>
                  </div>
                  <div className="pt-4 border-t border-[#111]/10 opacity-60">
                    <p className="font-space text-[9px] font-black uppercase tracking-widest text-[#111]">Ativo no sistema desde {userData.memberSince}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'enderecos' && (
          <div className="space-y-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-bebas text-2xl font-bold uppercase tracking-wider text-[#111] flex items-center">
                <MapPin className="w-6 h-6 mr-3 text-[var(--color-cta)]" /> Meus endereços de entrega
              </h2>
              {!isAddingAddress && (
                <button 
                  onClick={() => {
                    setNewAddress({ type: 'Residencial', street: '', number: '', complement: '', neighborhood: '', city: '', state: '', zip: '' });
                    setIsAddingAddress(true);
                  }}
                  className="flex items-center gap-2 bg-[#111] text-white px-4 py-2 font-space font-bold uppercase tracking-widest text-[9px] hover:bg-[var(--color-cta)] transition-all border-none outline-none"
                >
                  <Plus size={14} /> Novo Endereço
                </button>
              )}
            </div>

            {isAddingAddress ? (
              <div className="bg-white p-8 border border-[#111]/10 max-w-2xl shadow-sm">
                <h3 className="font-bebas text-xl font-bold uppercase tracking-wider mb-6 text-[#111]">
                  {newAddress.id ? "Editar Endereço Operacional" : "Cadastrar Novo Destino"}
                </h3>
                <form onSubmit={handleAddAddress} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2 space-y-1">
                    <label className="font-space text-[9px] font-black uppercase tracking-widest text-[#111] opacity-40">Tipo (Ex: Casa, Trabalho)</label>
                    <input required className="w-full bg-[#f5f2ed] border-none px-4 py-3 text-sm focus:ring-1 focus:ring-[var(--color-cta)] outline-none" value={newAddress.type} onChange={(e) => setNewAddress({...newAddress, type: e.target.value})} />
                  </div>
                  <div className="md:col-span-2 space-y-1">
                    <label className="font-space text-[9px] font-black uppercase tracking-widest text-[#111] opacity-40">Rua</label>
                    <input required className="w-full bg-[#f5f2ed] border-none px-4 py-3 text-sm focus:ring-1 focus:ring-[var(--color-cta)] outline-none" value={newAddress.street} onChange={(e) => setNewAddress({...newAddress, street: e.target.value})} />
                  </div>
                  <div className="space-y-1">
                    <label className="font-space text-[9px] font-black uppercase tracking-widest text-[#111] opacity-40">Número</label>
                    <input required className="w-full bg-[#f5f2ed] border-none px-4 py-3 text-sm focus:ring-1 focus:ring-[var(--color-cta)] outline-none" value={newAddress.number} onChange={(e) => setNewAddress({...newAddress, number: e.target.value})} />
                  </div>
                  <div className="space-y-1">
                    <label className="font-space text-[9px] font-black uppercase tracking-widest text-[#111] opacity-40">CEP</label>
                    <input 
                      required 
                      className="w-full bg-[#f5f2ed] border-none px-4 py-3 text-sm focus:ring-1 focus:ring-[var(--color-cta)] outline-none" 
                      value={newAddress.zip} 
                      onChange={(e) => setNewAddress({...newAddress, zip: e.target.value})} 
                      onBlur={handleCepBlur}
                    />
                  </div>
                  <div className="md:col-span-2 flex gap-4 pt-4">
                    <button type="submit" className="bg-[var(--color-cta)] text-white px-8 py-3 font-space font-bold uppercase tracking-widest text-[10px] hover:bg-[#111] transition-all border-none outline-none">Salvar</button>
                    <button type="button" onClick={() => setIsAddingAddress(false)} className="bg-transparent border border-[#111]/20 text-[#111] px-8 py-3 font-space font-bold uppercase tracking-widest text-[10px] border-none outline-none">Cancelar</button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {addresses.map((addr) => (
                  <div key={addr.id} className={`bg-white p-6 border transition-all ${addr.isDefault ? 'border-[var(--color-cta)] shadow-md' : 'border-[#111]/10 hover:border-[#8a9a7a]'}`}>
                    <div className="flex justify-between items-start mb-4">
                      <span className={`text-[9px] font-black tracking-widest uppercase px-2 py-1 ${addr.isDefault ? 'bg-[var(--color-cta)] text-white' : 'bg-[#8a9a7a]/20 text-[#8a9a7a]'}`}>
                        {addr.type} {addr.isDefault && " (PRINCIPAL)"}
                      </span>
                      {addr.isDefault && <Check size={16} className="text-[var(--color-cta)]" />}
                    </div>
                    <div className="space-y-1 mb-6 uppercase">
                      <p className="font-space text-sm font-bold text-[#111]">{addr.street}, {addr.number}</p>
                      <p className="font-space text-[11px] text-[#111]/60">{addr.city} - {addr.state}</p>
                      <p className="font-space text-[11px] font-bold text-[#111] mt-2 tracking-widest">CEP: {addr.zip}</p>
                    </div>
                    {!addr.isDefault && (
                      <button onClick={() => handleSetDefault(addr.id)} className="w-full bg-transparent border border-[#111]/10 py-2 text-[9px] font-black uppercase tracking-widest text-[#111]/60 hover:bg-[#111] hover:text-white transition-all border-none outline-none">Definir como Principal</button>
                    )}
                    
                    <div className="flex gap-2 mt-4 pt-4 border-t border-[#111]/5">
                      <button 
                        onClick={() => handleEdit(addr)}
                        className="flex-1 flex items-center justify-center gap-2 py-2 bg-[#8a9a7a]/10 text-[#111] text-[9px] font-black uppercase tracking-widest hover:bg-[#111] hover:text-white transition-all border-none outline-none"
                      >
                        <Edit2 size={12} /> Editar
                      </button>
                      <button 
                        onClick={() => handleDelete(addr.id)}
                        className="flex-1 flex items-center justify-center gap-2 py-2 bg-red-500/5 text-red-600 text-[9px] font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all border-none outline-none"
                      >
                        <Trash2 size={12} /> Excluir
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'pagamentos' && (
          <div className="bg-white/50 border border-dashed border-[#111]/10 p-20 text-center">
            <CreditCard size={32} className="mx-auto mb-4 text-[#111] opacity-20" />
            <p className="font-space text-[10px] font-bold uppercase tracking-[0.2em] text-[#111] opacity-40">Módulo em desenvolvimento.</p>
          </div>
        )}

        {activeTab === 'wishlist' && (
          <div className="space-y-8">
            {isAddingItems ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <button 
                      onClick={() => setIsAddingItems(false)}
                      className="text-[var(--color-cta)] font-bold text-[10px] uppercase tracking-widest mb-2 flex items-center gap-2"
                    >
                      ← Voltar para minhas listas
                    </button>
                    <h2 className="font-bebas text-3xl font-bold uppercase tracking-wider text-[#111]">
                      Adicionando itens à: {wishlists[activeListIndex]?.name}
                    </h2>
                  </div>
                  <div className="flex items-center gap-4">
                    <input 
                      type="text"
                      placeholder="BUSCAR EQUIPAMENTO..."
                      className="bg-white border border-[#111]/10 px-4 py-2 text-[10px] font-bold uppercase tracking-widest outline-none focus:border-[var(--color-cta)] w-64"
                      value={wishlistSearch}
                      onChange={(e) => setWishlistSearch(e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 max-h-[600px] overflow-y-auto p-2 scrollbar-hide">
                  {products
                    .filter(p => !wishlistSearch || p.name.toLowerCase().includes(wishlistSearch.toLowerCase()))
                    .map(product => (
                      <div key={product.id} className="bg-white border border-[#111]/5 p-4 flex gap-4 items-center">
                        <img src={product.image} alt={product.name} className="w-16 h-16 object-cover bg-gray-50" />
                        <div className="flex-1 min-w-0">
                          <p className="font-bebas text-lg truncate text-[#111]">{product.name}</p>
                          <p className="font-space text-[10px] font-bold text-[var(--color-cta)]">
                            R$ {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                          </p>
                        </div>
                        <button 
                          onClick={() => handleToggleItem(product.id)}
                          className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${wishlists[activeListIndex]?.items.includes(product.id) ? 'bg-[var(--color-cta)] text-white' : 'bg-gray-100 text-[#111] hover:bg-gray-200'}`}
                        >
                          {wishlists[activeListIndex]?.items.includes(product.id) ? <Check size={16} /> : <Plus size={16} />}
                        </button>
                      </div>
                    ))}
                </div>
              </div>
            ) : isCreatingList ? (
              <div className="bg-white p-12 border border-[#111]/10 max-w-xl mx-auto text-center shadow-lg">
                <Bookmark className="mx-auto mb-6 text-[var(--color-cta)]" size={48} />
                <h2 className="font-bebas text-3xl font-bold uppercase tracking-wider mb-6 text-[#111]">Nova Lista de Equipamentos</h2>
                <form onSubmit={handleCreateWishlist} className="space-y-6">
                  <div className="text-left">
                    <label className="font-space text-[10px] font-black uppercase tracking-widest text-[#111] opacity-40 mb-2 block">Identificador da Lista</label>
                    <input 
                      autoFocus
                      required
                      className="w-full bg-[#f5f2ed] border-none px-6 py-4 text-sm font-bold uppercase tracking-widest outline-none focus:ring-2 focus:ring-[var(--color-cta)]"
                      placeholder="EX: EQUIPAMENTO DE MISSÃO"
                      value={newListName}
                      onChange={(e) => setNewListName(e.target.value)}
                    />
                  </div>
                  <div className="flex gap-4">
                    <button type="submit" className="flex-1 bg-[var(--color-cta)] text-white py-4 font-space font-bold uppercase tracking-widest text-[10px] hover:bg-[#111] transition-all">Iniciar Seleção</button>
                    <button type="button" onClick={() => setIsCreatingList(false)} className="px-8 border border-[#111]/10 font-space font-bold uppercase tracking-widest text-[10px] hover:bg-gray-50">Cancelar</button>
                  </div>
                </form>
              </div>
            ) : wishlists.length === 0 ? (
              <div className="flex flex-col items-center justify-center min-h-[400px] bg-white/50 border border-dashed border-[#111]/10 p-12 text-center">
                <div className="w-16 h-16 bg-[#8a9a7a]/10 rounded-full flex items-center justify-center mb-6">
                  <Bookmark size={32} className="text-[#8a9a7a]" />
                </div>
                <h3 className="font-bebas text-2xl font-bold uppercase tracking-wider text-[#111] mb-2">Sua Coleção está Vazia</h3>
                <p className="font-space text-[11px] font-bold uppercase tracking-[0.1em] text-[#111] opacity-40 max-w-sm mb-8">
                  Crie sua primeira lista de desejos para organizar seus equipamentos e táticos favoritos.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button 
                    onClick={() => setIsCreatingList(true)}
                    className="bg-[var(--color-cta)] text-white px-8 py-4 font-space font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-[#111] transition-all flex items-center justify-center border-none outline-none"
                  >
                    <Plus className="w-4 h-4 mr-2" /> Criar Lista
                  </button>
                  <button onClick={() => navigate('/catalogo')} className="bg-transparent border border-[#111]/20 text-[#111] px-8 py-4 font-space font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-[#111] hover:text-white transition-all border-none outline-none">Explorar</button>
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                <div className="flex justify-between items-center">
                  <h2 className="font-bebas text-2xl font-bold uppercase tracking-wider text-[#111] flex items-center gap-3">
                    <Bookmark className="text-[var(--color-cta)]" /> Listas Operacionais Ativas
                  </h2>
                  <button 
                    onClick={() => setIsCreatingList(true)}
                    className="bg-[#111] text-white px-6 py-3 font-space font-bold uppercase tracking-widest text-[9px] hover:bg-[var(--color-cta)] transition-all flex items-center gap-2"
                  >
                    <Plus size={14} /> Nova Lista
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {wishlists.map((list, index) => (
                    <div key={list.id} className="bg-white border border-[#111]/10 p-8 shadow-sm group">
                      <div className="flex justify-between items-start mb-6">
                        <div>
                          <h3 className="font-bebas text-2xl font-bold uppercase tracking-wider text-[#111] mb-1">{list.name}</h3>
                          <p className="font-space text-[10px] font-bold text-[#111]/40 uppercase tracking-widest">
                            {list.items.length} ITENS REGISTRADOS • CRIADA EM {new Date(list.created_at).toLocaleDateString('pt-BR')}
                          </p>
                        </div>
                        <button 
                          onClick={() => handleDeleteWishlist(index)}
                          className="p-2 text-[#111]/20 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>

                      <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
                        {list.items.slice(0, 4).map(itemId => {
                           const product = products.find(p => p.id === itemId);
                           if (!product) return null;
                           return (
                             <div key={itemId} className="w-16 h-16 bg-gray-50 flex-shrink-0 border border-[#111]/5">
                               <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                             </div>
                           )
                        })}
                        {list.items.length > 4 && (
                          <div className="w-16 h-16 bg-gray-100 flex items-center justify-center flex-shrink-0 border border-[#111]/5 font-space font-bold text-[10px]">
                            +{list.items.length - 4}
                          </div>
                        )}
                        {list.items.length === 0 && (
                          <div className="flex-1 py-4 border-2 border-dashed border-gray-100 flex items-center justify-center font-space font-bold text-[9px] text-gray-400 uppercase">
                            Lista sem itens
                          </div>
                        )}
                      </div>

                      <div className="mt-8 flex gap-4">
                        <button 
                          onClick={() => {
                            setActiveListIndex(index);
                            setIsAddingItems(true);
                          }}
                          className="flex-1 bg-[var(--color-cta)] text-white py-3 font-space font-bold uppercase tracking-widest text-[9px] hover:bg-[#111] transition-all"
                        >
                          {list.items.length === 0 ? "Adicionar Itens" : "Gerenciar Itens"}
                        </button>
                        <button 
                          onClick={() => navigate('/catalogo')}
                          className="px-6 border border-[#111]/10 font-space font-bold uppercase tracking-widest text-[9px] hover:bg-gray-50"
                        >
                          Comprar Lista
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
