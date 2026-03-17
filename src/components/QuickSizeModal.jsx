import React, { useState } from 'react';
import { X, Plus, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const QuickSizeModal = ({ isOpen, onClose, product, onConfirm }) => {
  const [selectedSize, setSelectedSize] = useState('');

  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="bg-white w-full max-w-lg rounded-none shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="bg-militar p-4 flex justify-between items-center border-b border-gray-100">
          <h2 className="text-white font-black uppercase tracking-widest text-[11px]">Personalização de Carregamento</h2>
          <button onClick={onClose} className="text-white hover:rotate-90 transition-transform">
            <Plus size={24} className="rotate-45" />
          </button>
        </div>
        
        <div className="p-8">
          <div className="flex flex-col md:flex-row gap-8 mb-8 border-b border-gray-50 pb-8">
            <div className="w-full md:w-40 h-40 bg-superficie rounded-sm overflow-hidden flex-shrink-0 border border-gray-100 p-2">
              <img src={product.image} alt={product.name} className="w-full h-full object-contain" />
            </div>
            <div className="flex flex-col justify-center">
              <span className="text-gray-400 font-bold text-[9px] uppercase tracking-widest mb-2">{product.category}</span>
              <h3 className="font-black text-xl md:text-2xl uppercase tracking-tighter text-gray-900 leading-none mb-3">{product.name}</h3>
              <p className="text-escarlate text-3xl font-black font-mono">R$ {product.price.toFixed(2)}</p>
              
              <Link 
                to={`/produto/${product.id}`} 
                onClick={onClose}
                className="mt-4 text-militar font-black uppercase text-[10px] tracking-widest flex items-center gap-2 hover:text-escarlate transition-colors"
              >
                Ver Detalhes Completos <ExternalLink size={12} />
              </Link>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="text-[10px] font-black uppercase text-gray-900 mb-4 tracking-widest text-center">Selecione o Tamanho Operacional</h4>
              <div className="flex flex-wrap gap-3 justify-center">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[60px] h-14 flex items-center justify-center border-2 font-black transition-all text-sm tracking-wider
                      ${selectedSize === size 
                        ? 'border-escarlate bg-escarlate text-white shadow-lg' 
                        : 'border-gray-100 bg-white text-gray-900 hover:border-militar'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={() => {
                  if (selectedSize) {
                    onConfirm(selectedSize);
                    onClose();
                  }
                }}
                disabled={!selectedSize}
                className="w-full bg-militar text-white font-black py-5 rounded-none uppercase text-sm tracking-[0.2em] hover:bg-black transition-all disabled:bg-gray-100 disabled:text-gray-300 shadow-2xl active:scale-[0.98]"
              >
                Confirmar e Adicionar
              </button>
              <p className="text-center text-[9px] text-gray-400 font-medium uppercase mt-4 tracking-tighter">
                * O item será adicionado ao seu inventário após a confirmação.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickSizeModal;
