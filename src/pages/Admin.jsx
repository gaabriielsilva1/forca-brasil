import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  Package, 
  ShoppingCart, 
  Users, 
  Settings, 
  Plus, 
  Search, 
  Bell, 
  ChevronLeft, 
  ChevronRight, 
  MoreVertical, 
  Edit, 
  Trash2, 
  Copy,
  LayoutDashboard,
  Filter,
  ArrowUpRight,
  Zap,
  CheckCircle2,
  Clock,
  X
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { mockData } from '../data/mockData';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('orders'); // 'orders', 'products', 'dashboard'
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('forcaBrasil_adminProducts');
    return saved ? JSON.parse(saved) : mockData;
  });
  const [isEditPanelOpen, setIsEditPanelOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    localStorage.setItem('forcaBrasil_adminProducts', JSON.stringify(products));
  }, [products]);

  const orders = [
    { id: '#FB-9921', customer: 'João Silva Rodrigues', date: '22/04/2024', total: 1450.90, status: 'Processando' },
    { id: '#FB-9918', customer: 'Mariana Almeida Costa', date: '21/04/2024', total: 890.00, status: 'Pendente' },
    { id: '#FB-9915', customer: 'Ricardo Camargo', date: '21/04/2024', total: 2120.45, status: 'Enviado' },
    { id: '#FB-9909', customer: 'Felipe Barbosa', date: '20/04/2024', total: 345.10, status: 'Cancelado' },
    { id: '#FB-9904', customer: 'Amanda Souza', date: '20/04/2024', total: 5600.00, status: 'Enviado' }
  ];

  const handleEditProduct = (product) => {
    setSelectedProduct(product);
    setIsEditPanelOpen(true);
  };

  return (
    <div className="flex min-h-screen bg-[#f8f9fa] overflow-hidden -mt-20 pt-20">
      {/* Tactical Side Navigation */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-[var(--color-cream)] border-r border-[var(--color-ink)]/5 z-50 flex flex-col pt-8">
        <div className="px-8 mb-10">
          <h1 className="font-bebas text-2xl font-black text-[var(--color-ink)] tracking-tighter uppercase italic">Força Brasil</h1>
          <p className="font-space uppercase tracking-[0.2em] text-[9px] font-black opacity-40">Operação Tática HQ</p>
        </div>
        
        <nav className="flex-1 px-4 space-y-1">
          {[
            { id: 'dashboard', label: 'Painel', icon: LayoutDashboard },
            { id: 'orders', label: 'Pedidos', icon: ShoppingCart },
            { id: 'products', label: 'Produtos', icon: Package },
            { id: 'clients', label: 'Clientes', icon: Users },
            { id: 'settings', label: 'Configurações', icon: Settings }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3 font-space uppercase tracking-[0.1em] text-[10px] font-black transition-all border-none outline-none ${
                activeTab === item.id 
                  ? 'bg-[var(--color-sage)]/20 text-[var(--color-ink)] border-l-4 border-[var(--color-cta)]' 
                  : 'text-[var(--color-ink)] opacity-50 hover:opacity-100 hover:bg-[var(--color-sage)]/10'
              }`}
            >
              <item.icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-8 mt-auto border-t border-[var(--color-ink)]/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[var(--color-sage)] flex items-center justify-center grayscale">
              <span className="font-bebas text-xl font-bold">OP</span>
            </div>
            <div className="text-left">
              <p className="text-[10px] font-black font-space uppercase">Cmdo. Alpha</p>
              <p className="text-[8px] opacity-40 uppercase tracking-widest">Adm. Geral</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Command Center Canvas */}
      <main className="flex-1 ml-64 flex flex-col overflow-hidden">
        {/* Top Header Information Bar */}
        <header className="sticky top-0 z-40 h-20 bg-[#a3b18a] border-b border-[#111]/5 flex items-center justify-between px-10">
          <div className="flex-1 max-w-md relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 opacity-40" />
            <input 
              type="text" 
              placeholder="PESQUISAR NO ARSENAL..." 
              className="w-full bg-[#f8f9fa]/30 border-none pl-10 pr-4 py-2 font-space uppercase text-[10px] font-black tracking-widest outline-none focus:ring-1 focus:ring-[#CC1616]"
            />
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-black/5 rounded transition-all border-none outline-none"><Bell className="w-4 h-4" /></button>
              <button className="p-2 hover:bg-black/5 rounded transition-all border-none outline-none"><Settings className="w-4 h-4" /></button>
            </div>
            <button className="bg-[#CC1616] text-white px-6 py-3 font-bebas text-lg uppercase tracking-widest flex items-center gap-2 hover:bg-[#111] transition-all transform active:scale-95 border-none outline-none shadow-lg">
              <Plus className="w-5 h-5" /> Novo Registro
            </button>
          </div>
        </header>

        {/* Dynamic Content Canvas */}
        <div className="flex-1 p-10 overflow-y-auto no-scrollbar">
          {activeTab === 'orders' ? (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex justify-between items-end mb-12">
                <div className="text-left">
                  <h2 className="font-bebas text-5xl font-black uppercase tracking-tighter text-[#111] mb-2">Manifesto de <span className="text-[#CC1616] italic">Pedidos</span></h2>
                  <div className="flex gap-4 items-center">
                    <span className="w-2 h-2 bg-[#CC1616] animate-pulse"></span>
                    <p className="font-space text-[10px] font-black uppercase tracking-[0.2em] opacity-40">LOGÍSTICA & GESTÃO EM TEMPO REAL</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <select className="bg-[#edeeef] border-none font-space uppercase text-[9px] font-black tracking-widest px-4 py-2 outline-none focus:ring-1 focus:ring-[#CC1616]">
                    <option>STATUS: TODOS</option>
                    <option>PROCESSANDO</option>
                    <option>ENVIADO</option>
                    <option>CANCELADO</option>
                  </select>
                </div>
              </div>

              {/* Table Layout */}
              <div className="bg-white border border-[#111]/5 shadow-sm overflow-hidden">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-[#edeeef] text-[#111] font-space text-[10px] font-black uppercase tracking-widest border-b border-[#111]/5">
                      <th className="p-5">ID_PEDIDO</th>
                      <th className="p-5">NOME_CLIENTE</th>
                      <th className="p-5">DATA_ENTRADA</th>
                      <th className="p-5 text-right">VALOR_TOTAL</th>
                      <th className="p-5 text-center">STATUS</th>
                      <th className="p-5 text-right">COMANDOS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#111]/5">
                    {orders.map((order) => (
                      <tr key={order.id} className="hover:bg-[#a3b18a]/5 transition-colors group">
                        <td className="p-5 font-bebas text-xl font-bold text-[#CC1616] tracking-widest">{order.id}</td>
                        <td className="p-5">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-[#edeeef] flex items-center justify-center font-bebas font-bold text-xs">JS</div>
                            <span className="font-space font-bold text-xs uppercase text-[#111]">{order.customer}</span>
                          </div>
                        </td>
                        <td className="p-5 font-space font-bold text-[10px] text-[#111] opacity-60 uppercase">{order.date}</td>
                        <td className="p-5 text-right font-bebas text-xl font-black text-[#111]">R$ {order.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
                        <td className="p-5 text-center">
                          <span className={`inline-block px-3 py-1 font-space font-black text-[9px] uppercase tracking-widest ${
                            order.status === 'Processando' ? 'bg-[#CC1616]/10 text-[#CC1616]' :
                            order.status === 'Enviado' ? 'bg-[#a3b18a] text-white' :
                            order.status === 'Pendente' ? 'bg-[#111]/10 text-[#111]' :
                            'bg-gray-100 text-gray-400'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="p-5 text-right">
                          <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button className="p-2 hover:bg-[#CC1616] hover:text-white transition-all border-none outline-none"><Edit className="w-4 h-4" /></button>
                            <button className="p-2 hover:bg-[#111] hover:text-white transition-all border-none outline-none"><Trash2 className="w-4 h-4" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : activeTab === 'products' ? (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 text-left">
              <div className="flex justify-between items-end mb-12">
                <div>
                  <h2 className="font-bebas text-5xl font-black uppercase tracking-tighter text-[#111] mb-2">Arsenal de <span className="text-[#CC1616] italic">Equipamentos</span></h2>
                  <div className="flex gap-4 items-center">
                    <span className="w-2 h-2 bg-[#CC1616] animate-pulse"></span>
                    <p className="font-space text-[10px] font-black uppercase tracking-[0.2em] opacity-40">VISUALIZANDO {products.length} ITENS REGISTRADOS</p>
                  </div>
                </div>
                <div className="flex gap-3">
                   <select className="bg-[#edeeef] border-none font-space uppercase text-[9px] font-black tracking-widest px-4 py-2 outline-none focus:ring-1 focus:ring-[#CC1616]">
                    <option>FILTRAR CATEGORIA</option>
                    <option>MOCHILAS</option>
                    <option>VESTUÁRIO</option>
                  </select>
                </div>
              </div>

              {/* Products Table Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <div key={product.id} className="bg-white border border-[#111]/5 group relative overflow-hidden flex flex-col hover:shadow-xl transition-all duration-500">
                    <div className="aspect-video bg-[#edeeef] relative overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                      <div className="absolute top-4 left-4">
                        <span className="bg-[#CC1616] text-white px-3 py-1 font-space font-black text-[9px] uppercase tracking-widest italic">{product.category}</span>
                      </div>
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="font-bebas text-2xl font-black uppercase text-[#111] mb-4 truncate">{product.name}</h3>
                      <div className="mt-auto flex justify-between items-end">
                        <div className="text-left">
                          <p className="font-space text-[9px] font-black opacity-30 uppercase tracking-widest mb-1">Carga Operacional</p>
                          <p className="font-bebas text-3xl font-black text-[#111]">R$ {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                        </div>
                        <div className="flex gap-2">
                          <button 
                            onClick={() => handleEditProduct(product)}
                            className="p-3 bg-[#edeeef] text-[#111] hover:bg-[#CC1616] hover:text-white transition-all border-none outline-none"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left animate-in fade-in slide-in-from-bottom-4 duration-500">
               {/* Dashboard Widgets */}
               <div className="bg-[#edeeef] p-10 col-span-1 border-b-4 border-[#CC1616]">
                  <p className="font-space text-[10px] font-black uppercase tracking-widest opacity-40 mb-6">Receita de Campo (DIA)</p>
                  <div className="flex items-end justify-between">
                    <h3 className="font-bebas text-6xl font-black text-[#111]">R$ 12.8K</h3>
                    <div className="flex items-center gap-1 text-[#CC1616] mb-2 font-space font-black text-[10px]">
                      <ArrowUpRight className="w-3 h-3" />
                      <span>+14.2%</span>
                    </div>
                  </div>
               </div>
               <div className="bg-[#1a1f18] p-10 col-span-2 text-[#f5f2ed] relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Zap className="w-32 h-32" />
                  </div>
                  <div className="relative z-10 h-full flex flex-col">
                    <p className="font-space text-[10px] font-black uppercase tracking-widest text-[#a3b18a] mb-6">Status Operacional do Sistema</p>
                    <h3 className="font-bebas text-4xl font-black uppercase tracking-tight mb-4 leading-none text-white">Servidores em Capacidade Máxima</h3>
                    <div className="mt-auto flex items-center gap-4">
                      <CheckCircle2 className="w-6 h-6 text-[#a3b18a]" />
                      <span className="font-space text-xs font-bold uppercase tracking-widest text-white/60">Uptime Global: 99.98%</span>
                    </div>
                  </div>
               </div>

               <div className="col-span-1 lg:col-span-3 bg-white p-10 border border-[#111]/5">
                  <h3 className="font-bebas text-3xl font-black uppercase text-[#111] mb-8 border-b border-[#111]/5 pb-4">Ordens Críticas</h3>
                  <div className="space-y-4">
                    {[
                      { icon: Clock, label: '08 Pendentes de Logística', color: 'text-[#CC1616]' },
                      { icon: ShoppingCart, label: '03 Devoluções em Processo', color: 'text-[#111]' },
                      { icon: AlertTriangle, label: 'Reforço de Estoque Sugerido', color: 'text-[#a3b18a]' }
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between p-4 bg-[#f8f9fa] border-l-4 border-[#CC1616]/20 hover:border-[#CC1616] transition-all">
                        <div className="flex items-center gap-4">
                          <item.icon className={`w-5 h-5 ${item.color}`} />
                          <span className="font-space font-black text-[10px] uppercase tracking-widest">{item.label}</span>
                        </div>
                        <ArrowUpRight className="w-4 h-4 opacity-20" />
                      </div>
                    ))}
                  </div>
               </div>
            </div>
          )}
        </div>
      </main>

      {/* Side Edit Panel Overlay */}
      {isEditPanelOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <div className="absolute inset-0 bg-[#111]/60 backdrop-blur-sm" onClick={() => setIsEditPanelOpen(false)}></div>
          <aside className="relative w-full max-w-lg bg-[#f5f2ed] h-full shadow-2xl animate-in slide-in-from-right duration-500 overflow-y-auto no-scrollbar flex flex-col border-l-4 border-[#CC1616]">
            <div className="p-10 flex flex-col h-full text-left">
              <div className="flex justify-between items-center mb-10">
                <h3 className="font-bebas text-4xl font-black uppercase italic text-[#111]">Modificar Arsenal</h3>
                <button 
                  onClick={() => setIsEditPanelOpen(false)}
                  className="p-2 bg-[#111] text-white hover:bg-[#CC1616] transition-all border-none outline-none"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-8 flex-1">
                {/* Image Preview */}
                <div className="aspect-video bg-[#edeeef] relative overflow-hidden border border-[#111]/5 grayscale">
                  <img src={selectedProduct?.image} alt="Preview" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-[#111]/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
                    <span className="font-space font-black text-[10px] text-white border border-white px-4 py-2 uppercase tracking-widest">Alterar Mídia</span>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="font-space text-[10px] font-black uppercase tracking-widest opacity-40">Designação do Equipamento</label>
                    <input className="w-full bg-white border-none p-4 font-space font-bold text-sm outline-none focus:ring-1 focus:ring-[#CC1616] uppercase" defaultValue={selectedProduct?.name} />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="font-space text-[10px] font-black uppercase tracking-widest opacity-40">Preço Operacional (R$)</label>
                      <input className="w-full bg-white border-none p-4 font-bebas text-xl outline-none focus:ring-1 focus:ring-[#CC1616]" defaultValue={selectedProduct?.price} />
                    </div>
                    <div className="space-y-2">
                      <label className="font-space text-[10px] font-black uppercase tracking-widest opacity-40">Identificador SKU</label>
                      <input className="w-full bg-white border-none p-4 font-bebas text-xl outline-none focus:ring-1 focus:ring-[#CC1616]" defaultValue={`FB-${Math.floor(Math.random() * 9000) + 1000}`} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="font-space text-[10px] font-black uppercase tracking-widest opacity-40">Descrição de Campo</label>
                    <textarea 
                      className="w-full bg-white border-none p-4 font-space font-bold text-xs outline-none focus:ring-1 focus:ring-[#CC1616] h-32 resize-none"
                      defaultValue={selectedProduct?.description || "Equipamento de elite em Cordura 1000D com sistema modular. Testado em condições extremas de estresse operacional."}
                    ></textarea>
                  </div>
                </div>
              </div>

              <div className="mt-12 flex gap-4">
                <button 
                  onClick={() => setIsEditPanelOpen(false)}
                  className="flex-1 px-8 py-5 border-2 border-[#111]/10 font-space font-black text-[10px] uppercase tracking-widest hover:border-[#CC1616] hover:text-[#CC1616] transition-all border-none outline-none"
                >
                  Descartar
                </button>
                <button 
                  onClick={() => setIsEditPanelOpen(false)}
                  className="flex-[2] px-8 py-5 bg-[#CC1616] text-white font-bebas text-2xl uppercase tracking-[0.2em] hover:bg-[#111] transition-all shadow-xl border-none outline-none"
                >
                  Confirmar Alterações
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* System Status Pip */}
      <div className="fixed bottom-6 right-6 z-50">
        <div className="bg-[#111] text-white px-4 py-2 font-space text-[9px] font-black uppercase tracking-widest flex items-center gap-3">
          <span className="w-2 h-2 bg-[#CC1616] animate-pulse"></span>
          <span>Sistema: Protocolo Ativo Beta-1</span>
        </div>
      </div>
    </div>
  );
};

// Help icons placeholder
const AlertTriangle = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
);

export default Admin;
