import { Link } from 'react-router-dom';
import FBLogo from './FBLogo';

const Footer = () => {
  return (
    <footer className="bg-[var(--color-sage)] text-white">
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <FBLogo />
          <p className="text-[11px] font-medium leading-relaxed text-white/70 max-w-[220px] mt-4">
            Equipamentos de alta performance projetados para o seu dia a dia e aventuras. Desenvolvidos para durabilidade e resistência absoluta.
          </p>
          <div className="flex gap-3 mt-5">
            {['📦', '🗺️', '⭐'].map((icon, i) => (
              <span key={i} className="w-8 h-8 bg-white/10 rounded flex items-center justify-center text-sm hover:bg-white/20 transition-colors cursor-pointer">
                {icon}
              </span>
            ))}
          </div>
        </div>

        {/* Institucional */}
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-white/50 mb-4">Institucional</p>
          <ul className="space-y-2 text-[12px] font-medium text-white/80">
            <li><Link to="/sobre" onClick={() => window.scrollTo(0,0)} className="hover:text-white transition-colors">Sobre Nós</Link></li>
            <li><Link to="/politicas?tab=termos" onClick={() => window.scrollTo(0,0)} className="hover:text-white transition-colors">Termos de Uso</Link></li>
            <li><Link to="/politicas?tab=privacidade" onClick={() => window.scrollTo(0,0)} className="hover:text-white transition-colors">Privacidade</Link></li>
            <li><Link to="/politicas?tab=devolucoes" onClick={() => window.scrollTo(0,0)} className="hover:text-white transition-colors">Devoluções</Link></li>
          </ul>
        </div>

        {/* Suporte */}
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-white/50 mb-4">Suporte</p>
          <ul className="space-y-2 text-[12px] font-medium text-white/80">
            <li>
              <a href="https://wa.me/5548999999999" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                Envio
              </a>
            </li>
            <li><Link to="/politicas?tab=devolucoes" onClick={() => window.scrollTo(0,0)} className="hover:text-white transition-colors">Devoluções</Link></li>
            <li>
              <a href="https://wa.me/5548999999999" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                Contato
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-white/50 mb-4">Novidades</p>
          <p className="text-[11px] text-white/70 mb-3 leading-relaxed">
            Cadastre-se para receber ofertas exclusivas e atualizações sobre novos produtos.
          </p>
          <form className="flex" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Digite seu e-mail"
              className="flex-1 bg-white/10 text-white text-[11px] px-3 py-2 outline-none placeholder:text-white/40 border border-white/20"
            />
            <button
              type="submit"
              className="bg-[var(--color-cta)] px-3 py-2 text-white hover:bg-[var(--color-cta-hover)] transition-colors"
            >
              ▶
            </button>
          </form>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2 text-[10px] font-medium text-white/50 uppercase tracking-widest">
          <span>© 2024 Força Brasil. Sua loja completa de equipamentos e aventura.</span>
          <div className="flex gap-6">
            <Link to="/politicas?tab=termos" onClick={() => window.scrollTo(0,0)} className="hover:text-white transition-colors">Termos</Link>
            <Link to="/politicas?tab=privacidade" onClick={() => window.scrollTo(0,0)} className="hover:text-white transition-colors">Privacidade</Link>
            <Link to="/politicas?tab=devolucoes" onClick={() => window.scrollTo(0,0)} className="hover:text-white transition-colors">Devoluções</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
