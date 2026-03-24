import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Tenta scroll imediato e sem animação (instant)
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant'
    });
    
    // Pequeno fallback para garantir que o scroll ocorra mesmo se o conteúdo demorar a renderizar
    const timeoutId = setTimeout(() => {
      window.scrollTo(0, 0);
    }, 0);

    return () => clearTimeout(timeoutId);
  }, [pathname]);

  return null;
};

export default ScrollToTop;
