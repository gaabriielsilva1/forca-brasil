import React from 'react';
import { Package, Truck, CheckCircle2, ShoppingCart, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MyOrders = () => {
    const navigate = useNavigate();

    const stats = [
        { label: "MISSÕES ATIVAS", value: "02", icon: Truck, color: "text-[#CC1616]" },
        { label: "CONCLUÍDAS", value: "14", icon: CheckCircle2, color: "text-[#8a9a7a]" }
    ];

    const orders = [
        {
            id: "#FB-99210-TAC",
            date: "24 OUT, 2023",
            status: "ENVIADO", 
            product: "Colete Porta-Placas Operacional Gen IV",
            specs: "Sistema Modular • Multicam Black",
            qty: "01",
            total: 1450.00,
            image: "https://images.unsplash.com/photo-1584381532441-df590aa0743b?q=80&w=300&auto=format&fit=crop"
        },
        {
            id: "#FB-88452-LOG",
            date: "12 SET, 2023",
            status: "ENTREGUE",
            product: "Bota de Combate Apex V2",
            specs: "Solado Vibram • À prova d'água",
            qty: "01",
            total: 890.00,
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=300&auto=format&fit=crop"
        },
        {
            id: "#FB-87111-SUP",
            date: "05 AGO, 2023",
            status: "ENTREGUE",
            product: "Óculos Balísticos Specter",
            specs: "ANSI Z87.1+ • Lentes Escuras/Claras",
            qty: "02",
            total: 420.00,
            image: "https://images.unsplash.com/photo-1511499767390-90342f16b147?q=80&w=300&auto=format&fit=crop"
        }
    ];

    return (
        <div className="flex-1 flex max-w-[1920px] mx-auto w-full bg-[#f5f2ed]">
            {/* SideNavBar (Shared with Profile) */}
            <aside className="w-64 bg-[#f5f2ed] border-r border-[#111]/5 hidden lg:flex flex-col h-screen sticky top-20">
                <div className="p-8 pb-4">
                    <h2 className="font-space font-black text-[10px] uppercase tracking-widest text-[#8a9a7a] mb-1">PAINEL</h2>
                    <div className="font-bebas text-lg text-[#CC1616]">ID: BR-7742</div>
                </div>
                <nav className="flex-1 mt-4">
                    <button onClick={() => navigate('/perfil')} className="w-full flex items-center px-8 py-4 text-[#111] opacity-70 hover:bg-[#8a9a7a]/10 font-bold font-space uppercase tracking-[0.2em] text-[10px] transition-all">
                        <Package className="w-4 h-4 mr-4" /> Perfil
                    </button>
                    <button className="w-full flex items-center px-8 py-4 bg-[#8a9a7a]/10 text-[#CC1616] border-l-4 border-[#CC1616] font-bold font-space uppercase tracking-[0.2em] text-[10px] transition-all">
                        <ShoppingCart className="w-4 h-4 mr-4 text-[#CC1616]" /> Minhas Ordens
                    </button>
                    <button className="w-full flex items-center px-8 py-4 text-[#111] opacity-70 hover:bg-[#8a9a7a]/10 font-bold font-space uppercase tracking-[0.2em] text-[10px] transition-all">
                        <Truck className="w-4 h-4 mr-4" /> Endereços
                    </button>
                </nav>
            </aside>

            {/* Main Content */}
            <section className="flex-1 p-8 lg:p-12 bg-[#8a9a7a]/5">
                <div className="max-w-5xl mx-auto">
                    <header className="mb-12 text-left">
                        <h1 className="font-bebas text-5xl font-black tracking-tighter text-[#111] uppercase mb-2">Minhas Ordens</h1>
                        <p className="text-[#111] opacity-60 font-space font-bold uppercase tracking-[0.1em] text-xs">Acompanhamento de logística e manifesto de equipamentos.</p>
                        <div className="w-24 h-1 bg-[#CC1616] mt-4"></div>
                    </header>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
                        {stats.map((stat, i) => (
                            <div key={i} className={`bg-white p-8 border border-[#111]/5 shadow-sm hover:shadow-md transition-all ${i === 0 ? 'border-b-4 border-b-[#CC1616]' : ''}`}>
                                <span className="text-[9px] font-black uppercase tracking-[0.3em] text-[#8a9a7a] mb-4 block">{stat.label}</span>
                                <div className="flex items-end justify-between">
                                    <span className="text-4xl font-bebas font-black text-[#111]">{stat.value}</span>
                                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Orders List */}
                    <div className="flex flex-col gap-8">
                        {orders.map((order, i) => (
                            <div key={i} className="group bg-white transition-all duration-300 hover:shadow-xl border border-[#111]/5 flex flex-col md:flex-row text-left">
                                {/* Side Bar of Card */}
                                <div className={`md:w-52 shrink-0 flex flex-col gap-6 p-8 border-r border-[#111]/5 ${order.status === 'SHIPPED' ? 'bg-[#CC1616]/5' : ''}`}>
                                    <div>
                                        <span className="text-[9px] font-black uppercase tracking-widest text-[#8a9a7a] block mb-1">Manifesto ID</span>
                                        <span className="font-bebas text-xl font-bold text-[#111] tracking-wider">{order.id}</span>
                                    </div>
                                    <div>
                                        <span className="text-[9px] font-black uppercase tracking-widest text-[#8a9a7a] block mb-1">Data de Despacho</span>
                                        <span className="font-space font-black text-xs text-[#111] uppercase tracking-tighter">{order.date}</span>
                                    </div>
                                    <div className="mt-2">
                                        <span className={`inline-flex items-center px-3 py-1 text-[10px] font-black uppercase tracking-widest ${order.status === 'ENVIADO' ? 'bg-[#CC1616] text-white' : 'bg-[#8a9a7a] text-white'}`}>
                                            {order.status === 'ENVIADO' ? 'DESPACHADO' : 'CONCLUÍDO'}
                                        </span>
                                    </div>
                                </div>

                                {/* Content Part */}
                                <div className="flex-grow flex flex-col md:flex-row gap-8 p-8 items-center md:items-start text-center md:text-left">
                                    <div className="w-24 h-24 bg-[#f5f2ed] shrink-0 overflow-hidden border border-[#111]/5 p-2">
                                        <img className={`w-full h-full object-contain ${order.status === 'DELIVERED' ? 'grayscale opacity-60' : ''}`} src={order.product === "Operative Plate Carrier Gen IV" ? "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=300&auto=format&fit=crop" : order.image} alt={order.product} />
                                    </div>
                                    
                                    <div className="flex-grow self-center">
                                        <h3 className={`font-bebas text-2xl font-black uppercase tracking-tight text-[#111] mb-1 ${order.status === 'DELIVERED' ? 'opacity-60' : ''}`}>{order.product}</h3>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-[#8a9a7a] mt-2 italic">{order.specs}</p>
                                        <div className="mt-6 flex gap-6 justify-center md:justify-start">
                                            <span className="text-[10px] font-black text-[#111] opacity-40 uppercase tracking-widest">QTD: {order.qty}</span>
                                            <span className="text-[10px] font-black text-[#111] uppercase tracking-widest">TOTAL: R$ {order.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                                        </div>
                                    </div>

                                    <div className="shrink-0 w-full md:w-auto self-center">
                                        <button className={`w-full md:w-auto px-8 py-4 font-space font-black uppercase tracking-[0.2em] text-[10px] transition-all transform border-none outline-none ${order.status === 'ENVIADO' ? 'bg-[#CC1616] text-white hover:bg-[#111] hover:scale-105 shadow-lg' : 'bg-[#111]/5 text-[#111] hover:bg-[#8a9a7a] hover:text-white'}`}>
                                            {order.status === 'ENVIADO' ? 'Rastrear Ordens' : 'Reordenar Kit'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-16 flex justify-center">
                        <button className="font-space font-bold uppercase tracking-widest text-[10px] py-4 px-12 border-2 border-[#111]/10 text-[#111] hover:border-[#CC1616] hover:text-[#CC1616] transition-all duration-300">
                            Carregar Outros Arquivos
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default MyOrders;
