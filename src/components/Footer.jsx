
import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Instagram, Facebook } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#1a1f18] text-gray-300 py-12 border-t-4 border-escarlate mt-auto">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-xl font-black text-white uppercase mb-4 tracking-wider">Força Brasil</h3>
          <p className="text-sm leading-relaxed mb-6 font-medium text-gray-400">Equipamentos táticos e de sobrevivência testados em condições extremas para missões reais.</p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-sm bg-gray-800 flex items-center justify-center hover:bg-militar transition-colors text-white"><Instagram size={20} /></a>
            <a href="#" className="w-10 h-10 rounded-sm bg-gray-800 flex items-center justify-center hover:bg-militar transition-colors text-white"><Facebook size={20} /></a>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-bold text-white uppercase mb-4 tracking-wider">Navegação Rápida</h4>
          <ul className="space-y-2 text-sm font-medium text-gray-400">
            <li><Link to="/" className="hover:text-militar transition-colors">Início</Link></li>
            <li><Link to="/catalogo" className="hover:text-militar transition-colors">Catálogo Completo</Link></li>
            <li><Link to="/carrinho" className="hover:text-militar transition-colors">Seu Carrinho</Link></li>
            <li><Link to="/login" className="hover:text-militar transition-colors">Minha Conta</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold text-white uppercase mb-4 tracking-wider">Contato & Local</h4>
          <ul className="space-y-3 text-sm font-medium text-gray-400">
            <li className="flex gap-3"><MapPin size={18} className="text-militar flex-shrink-0" /> <span>Rua Centenário, 456<br />Centro - Criciúma/SC</span></li>
            <li className="flex gap-3 items-center"><Phone size={18} className="text-militar" /> <span>(11) 99999-9999</span></li>
            <li className="flex gap-3 items-center"><Mail size={18} className="text-militar" /> <span>contato@forcabrasil.com.br</span></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold text-white uppercase mb-4 tracking-wider">Newsletter</h4>
          <p className="text-sm font-medium mb-4 text-gray-400">Receba novidades e equipamentos no seu email, recruta.</p>
          <form className="flex rounded-sm overflow-hidden">
            <input type="email" placeholder="SEU EMAIL..." className="w-full px-3 py-2 bg-gray-800 outline-none text-white text-sm" />
            <button type="submit" className="bg-escarlate px-4 font-bold text-white uppercase text-sm hover:bg-red-800 transition-colors">Assinar</button>
          </form>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-gray-800 text-center text-xs font-bold uppercase tracking-wider text-gray-500">
        &copy; {new Date().getFullYear()} Força Brasil Militar. Todos os direitos reservados.
      </div>
    </footer>
  );
};

export default Footer;
