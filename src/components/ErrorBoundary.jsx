import React from 'react';
import { AlertCircle, RotateCcw } from 'lucide-react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Erro tático capturado:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center bg-superficie">
          <div className="w-20 h-20 bg-escarlate/10 rounded-full flex items-center justify-center mb-6">
            <AlertCircle size={40} className="text-escarlate" />
          </div>
          <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter mb-4">Ops, Tivemos um Problema Tático</h2>
          <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest mb-8 max-w-md">
            Ocorreu um erro inesperado na renderização deste componente. Nossos especialistas já foram notificados.
          </p>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-militar text-white px-8 py-4 font-black uppercase text-xs tracking-widest flex items-center gap-2 hover:bg-black transition-all shadow-xl"
          >
            <RotateCcw size={16} /> Reiniciar Sistema
          </button>
        </div>
      );
    }

    return this.props.children; 
  }
}

export default ErrorBoundary;
