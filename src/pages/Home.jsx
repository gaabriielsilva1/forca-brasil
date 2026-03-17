import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Truck, ShieldCheck, Headset, ChevronLeft, ChevronRight, Percent, ShoppingCart } from 'lucide-react';
import { mockData } from '../data/mockData';
import { useShop } from '../context/ShopContext';
import { toast } from 'react-hot-toast';
import heroImg from '../assets/hero.png';
import QuickSizeModal from '../components/QuickSizeModal';

const banners = [
  {
    id: 1,
    title: "Equipamento de Elite",
    subtitle: "Resistência máxima para missões críticas.",
    image: heroImg
  },
  {
    id: 2,
    title: "Cutelaria Tática",
    subtitle: "Lâminas de alta performance em aço carbono.",
    image: "https://images.unsplash.com/photo-1589104082498-34eb1df4d9d1?w=1200&q=80"
  },
  {
    id: 3,
    title: "Vestuário Operacional",
    subtitle: "Conforto e camuflagem para todos os terrenos.",
    image: "https://images.unsplash.com/photo-1596541530949-c1e1ecaca779?w=1200&q=80"
  }
];

const Home = () => {
  const [currentBanner, setCurrentBanner] = useState(0);
  const [discountIndex, setDiscountIndex] = useState(0);
  const { adicionarAoCarrinho } = useShop();
  const [sizeModal, setSizeModal] = useState({ isOpen: false, product: null });

  // Filter items with "discount" (mocking some as discounted)
  const discountedItems = mockData.map(item => ({
    ...item,
    oldPrice: item.price * 1.2
  })).slice(0, 6);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextBanner = () => setCurrentBanner((prev) => (prev + 1) % banners.length);
  const prevBanner = () => setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length);

  return (
    <div className="bg-superficie">
      {/* Rotating Hero Banner */}
      <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center bg-black overflow-hidden">
        {banners.map((banner, index) => (
          <div 
            key={banner.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentBanner ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
            style={{ 
              backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${banner.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            <div className="h-full flex flex-col items-center justify-center text-center px-4">
              <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-4 animate-fadeInUp">
                {banner.title}
              </h1>
              <div className="w-20 h-1 bg-escarlate mb-6"></div>
              <p className="text-lg md:text-xl text-gray-200 mb-10 font-medium max-w-2xl mx-auto">
                {banner.subtitle}
              </p>
              <Link to="/catalogo" className="bg-escarlate text-white px-10 py-4 font-black text-sm rounded-sm uppercase tracking-wider hover:bg-red-800 transition-all transform hover:scale-105 shadow-xl">
                Ver Equipamentos
              </Link>
            </div>
          </div>
        ))}
        
        {/* Banner Controls */}
        <button onClick={prevBanner} className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/10 hover:bg-white/20 p-2 rounded-full text-white transition-colors">
          <ChevronLeft size={32} />
        </button>
        <button onClick={nextBanner} className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/10 hover:bg-white/20 p-2 rounded-full text-white transition-colors">
          <ChevronRight size={32} />
        </button>
        
        {/* Banner Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {banners.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setCurrentBanner(i)}
              className={`w-3 h-3 rounded-full transition-all ${i === currentBanner ? 'bg-escarlate w-8' : 'bg-white/50'}`}
            />
          ))}
        </div>
      </section>
      
      {/* Icons Section (Restored to larger size) */}
      <section className="py-20 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="px-6 py-10 border border-gray-100 rounded-sm shadow-sm hover:shadow-md transition-shadow hover:border-militar group bg-superficie">
               <div className="w-16 h-16 mx-auto bg-militar text-white flex items-center justify-center rounded-sm mb-6 group-hover:bg-escarlate transition-colors">
                  <Truck size={32} />
               </div>
               <h3 className="text-xl font-black text-gray-800 mb-3 uppercase tracking-wide">Pronta Entrega</h3>
               <p className="text-gray-600 font-medium leading-relaxed">Amplo estoque verificado para envio imediato para todas as frentes no território nacional.</p>
            </div>
            <div className="px-6 py-10 border border-gray-100 rounded-sm shadow-sm hover:shadow-md transition-shadow hover:border-militar group bg-superficie">
               <div className="w-16 h-16 mx-auto bg-militar text-white flex items-center justify-center rounded-sm mb-6 group-hover:bg-escarlate transition-colors">
                  <ShieldCheck size={32} />
               </div>
               <h3 className="text-xl font-black text-gray-800 mb-3 uppercase tracking-wide">100% Original</h3>
               <p className="text-gray-600 font-medium leading-relaxed">Trabalhamos estritamente com equipamentos operacionais certificados pelos melhores fabricantes.</p>
            </div>
            <div className="px-6 py-10 border border-gray-100 rounded-sm shadow-sm hover:shadow-md transition-shadow hover:border-militar group bg-superficie">
               <div className="w-16 h-16 mx-auto bg-militar text-white flex items-center justify-center rounded-sm mb-6 group-hover:bg-escarlate transition-colors">
                  <Headset size={32} />
               </div>
               <h3 className="text-xl font-black text-gray-800 mb-3 uppercase tracking-wide">Suporte Especializado</h3>
               <p className="text-gray-600 font-medium leading-relaxed">Especialistas com conhecimento prático prontos para te ajudar na escolha do melhor carregamento.</p>
            </div>
        </div>
      </section>

      {/* Discounted Items Carousel */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-3">
              <div className="bg-escarlate text-white p-2 text-xl">
                <Percent size={24} />
              </div>
              <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tighter">Ofertas Sugeridas</h2>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => setDiscountIndex(prev => Math.max(0, prev - 1))}
                className={`p-2 rounded-full border border-gray-200 transition-colors ${discountIndex === 0 ? 'text-gray-300' : 'hover:bg-militar hover:text-white'}`}
              >
                <ChevronLeft size={24} />
              </button>
              <button 
                onClick={() => setDiscountIndex(prev => Math.min(discountedItems.length - 3, prev + 1))}
                className={`p-2 rounded-full border border-gray-200 transition-colors ${discountIndex >= discountedItems.length - 3 ? 'text-gray-300' : 'hover:bg-militar hover:text-white'}`}
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>

          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out" 
              style={{ transform: `translateX(-${discountIndex * (100 / 3)}%)` }}
            >
              {discountedItems.map(item => (
                <div key={item.id} className="w-full md:w-1/3 flex-shrink-0 px-3">
                  <div className="bg-white border border-gray-200 rounded-sm shadow-sm hover:shadow-lg transition-all group h-full flex flex-col">
                    <Link to={`/produto/${item.id}`} className="relative aspect-[4/5] overflow-hidden bg-gray-50 border-b border-gray-100 flex items-center justify-center">
                      <img src={item.image} alt={item.name} className="object-cover h-full w-full group-hover:scale-110 transition-transform duration-700" />
                      <div className="absolute top-4 right-4 bg-escarlate text-white font-black px-3 py-1 text-sm rounded-sm animate-pulse">
                        -20%
                      </div>
                    </Link>
                    <div className="p-6 flex flex-col flex-1">
                      <span className="text-[10px] font-black text-militar uppercase tracking-widest mb-2">{item.category}</span>
                      <Link to={`/produto/${item.id}`}>
                        <h3 className="font-bold text-gray-900 mb-4 h-12 overflow-hidden leading-tight text-lg hover:text-militar transition-colors">{item.name}</h3>
                      </Link>
                      <div className="mt-auto flex items-end justify-between">
                        <div>
                          <p className="text-gray-400 line-through text-sm">R$ {item.oldPrice.toFixed(2)}</p>
                          <p className="text-3xl font-black text-escarlate">R$ {item.price.toFixed(2)}</p>
                        </div>
                        <button 
                          onClick={() => {
                            if (item.sizes) {
                              setSizeModal({ isOpen: true, product: item });
                            } else {
                              adicionarAoCarrinho(item);
                              toast.success(`${item.name} pronto para combate!`, { icon: '📦' });
                            }
                          }}
                          className="bg-militar text-white p-3 hover:bg-black transition-colors"
                        >
                          <ShoppingCart size={20} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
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
          toast.success(`${sizeModal.product.name} (${size}) pronto para combate!`, { icon: '📦' });
        }}
      />
    </div>
  );
};

export default Home;
