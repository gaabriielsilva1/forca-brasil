import React from 'react';
import { MapPin, Clock, Phone } from 'lucide-react';

const Locator = () => {
  return (
    <div className="bg-superficie flex-1 py-16">
      <div className="max-w-5xl mx-auto px-4">
        <h1 className="text-3xl font-black uppercase mb-8 text-center text-gray-800">Nossa Base Física</h1>
        
        <div className="flex flex-col gap-8 bg-white p-8 rounded-sm shadow-sm border border-gray-200">
          
          <div className="flex flex-col gap-4 border-b border-gray-100 pb-8">
            <h2 className="text-2xl font-black flex items-center gap-3 text-militar uppercase">
              <MapPin size={28} className="text-escarlate" /> Unidade Central - São Paulo
            </h2>
            <p className="font-medium text-gray-700"><strong>Endereço:</strong> Av. Rio Branco, 1234 - Centro, São Paulo - SP, 01000-000</p>
            <p className="flex items-center gap-2 font-medium text-gray-700"><Phone size={18} className="text-militar"/> <strong>Telefone:</strong> (11) 99999-9999</p>
            <p className="flex items-center gap-2 font-medium text-gray-700"><Clock size={18} className="text-militar"/> <strong>Horário de Funcionamento:</strong> Seg-Sex: 08h às 18h | Sáb: 08h às 14h</p>
          </div>

          <div className="h-96 bg-gray-100 rounded-sm border border-gray-200 flex items-center justify-center flex-col shadow-inner">
            <MapPin size={48} className="text-escarlate mb-4" />
            <h3 className="text-xl font-bold text-gray-600 uppercase tracking-widest">Mapa Interativo Indisponível</h3>
            <p className="text-gray-500 font-medium">Aguardando coordenadas de satélite (API Key).</p>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Locator;
