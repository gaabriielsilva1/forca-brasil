import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ShieldCheck, RefreshCw, Lock, ChevronRight } from 'lucide-react';

const TABS = [
  { id: 'termos', label: 'Termos de Uso', icon: ShieldCheck },
  { id: 'privacidade', label: 'Privacidade & LGPD', icon: Lock },
  { id: 'devolucoes', label: 'Trocas e Devoluções', icon: RefreshCw },
];

const Policies = ({ activeTab: initialTab }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState(initialTab || 'termos');

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab && TABS.find(t => t.id === tab)) {
      setActiveTab(tab);
    } else if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [searchParams, initialTab]);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setSearchParams({ tab: tabId });
  };

  return (
    <div className="bg-superficie flex-1 py-12">
      <div className="max-w-4xl mx-auto px-4">

        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">
            <span>Força Brasil</span>
            <ChevronRight size={12} />
            <span className="text-gray-800">Políticas e Termos</span>
          </div>
          <h1 className="text-4xl font-black text-gray-900 uppercase tracking-tighter">
            Políticas & Termos
          </h1>
          <p className="text-gray-500 font-medium mt-2 text-sm">
            Última atualização: Março de 2025 · Força Brasil LTDA — CNPJ: 00.000.000/0001-00
          </p>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 mb-8 overflow-x-auto">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`flex items-center gap-2 px-6 py-4 text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all border-b-2 -mb-px ${
                activeTab === tab.id
                  ? 'border-escarlate text-escarlate'
                  : 'border-transparent text-gray-400 hover:text-gray-700'
              }`}
            >
              <tab.icon size={14} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="bg-white p-8 md:p-12 border border-gray-100 shadow-sm prose-custom">

          {/* --- TERMOS DE USO --- */}
          {activeTab === 'termos' && (
            <div className="space-y-8">
              <PolicySection title="1. Objeto e Aceitação">
                <p>
                  Ao acessar e utilizar o site da <strong>Força Brasil</strong> (www.forcabrasil.com.br), você
                  concorda com estes Termos de Uso e com a nossa Política de Privacidade. Se não concordar,
                  por favor, não utilize nossos serviços.
                </p>
              </PolicySection>

              <PolicySection title="2. Produtos e Comercialização">
                <p>
                  A Força Brasil comercializa equipamentos de alta performance, camping e itens especializados. Alguns
                  produtos seguem normas específicas de aquisição, cuja conclusão está condicionada à apresentação de documentos
                  exigidos por lei (comprovante de maioridade, etc.).
                </p>
                <p className="mt-3">
                  <strong>A Força Brasil reserva-se o direito de cancelar qualquer pedido</strong> cujo comprador
                  não atenda os requisitos legais para aquisição do produto. Nestes casos, o valor será
                  integralmente reembolsado.
                </p>
              </PolicySection>

              <PolicySection title="3. Cadastro e Responsabilidade">
                <p>
                  O usuário é responsável pela veracidade das informações fornecidas. Dados falsos, especialmente
                  para aquisição de produtos controlados, poderão configurar crime, sujeitando o infrator às
                  penalidades previstas em lei.
                </p>
              </PolicySection>

              <PolicySection title="4. Preços e Pagamentos">
                <p>
                  Os preços exibidos são em Real (BRL) e podem ser alterados sem aviso prévio. O desconto de
                  5% para pagamento via Pix é aplicado automaticamente no checkout e é válido para compras
                  efetuadas na plataforma.
                </p>
              </PolicySection>

              <PolicySection title="5. Limitação de Responsabilidade">
                <p>
                  A Força Brasil não se responsabiliza pelo uso indevido dos produtos comercializados. O
                  comprador é integralmente responsável pela utilização dos itens adquiridos, devendo observar
                  as leis brasileiras vigentes.
                </p>
              </PolicySection>

              <PolicySection title="6. Foro">
                <p>
                  Para dirimir quaisquer controvérsias, fica eleito o Foro da Comarca de Criciúma/SC, com
                  renúncia a qualquer outro por mais privilegiado que seja.
                </p>
              </PolicySection>
            </div>
          )}

          {/* --- PRIVACIDADE & LGPD --- */}
          {activeTab === 'privacidade' && (
            <div className="space-y-8">
              <div className="p-4 bg-blue-50 border-l-4 border-blue-500 mb-8">
                <p className="text-blue-800 font-black text-[10px] uppercase tracking-widest">
                  Estamos em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD)
                </p>
              </div>

              <PolicySection title="1. Quais dados coletamos?">
                <ul className="list-none space-y-2 mt-2">
                  {[
                    'Nome completo e CPF (identificação legal)',
                    'E-mail e telefone (comunicação e suporte)',
                    'Endereço de entrega (logística)',
                    'Dados de navegação e cookies (melhoria de experiência)',
                  ].map((item, i) => (
                    <li key={i} className="flex gap-2 items-start">
                      <span className="text-militar font-black mt-0.5">●</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </PolicySection>

              <PolicySection title="2. Como usamos seus dados?">
                <p>
                  Seus dados são utilizados exclusivamente para: processamento de pedidos; comunicação sobre
                  status de envio; validação de documentos obrigatórios; cumprimento de obrigações legais.
                </p>
                <p className="mt-3">
                  <strong>Não vendemos, alugamos ou compartilhamos seus dados pessoais</strong> com terceiros
                  para fins comerciais sem seu consentimento.
                </p>
              </PolicySection>

              <PolicySection title="3. Com quem compartilhamos?">
                <p>
                  Apenas na estrita necessidade operacional, com: gateways de pagamento (Mercado Pago/Pix);
                  transportadoras parceiras para envio; autoridades competentes quando exigido por lei.
                </p>
              </PolicySection>

              <PolicySection title="4. Seus direitos (LGPD)">
                <ul className="list-none space-y-2 mt-2">
                  {[
                    'Confirmação da existência de tratamento dos seus dados',
                    'Acesso aos seus dados pessoais',
                    'Correção de dados incompletos ou inexatos',
                    'Eliminação dos dados tratados',
                    'Portabilidade dos dados a outro fornecedor',
                    'Revogação do consentimento a qualquer momento',
                  ].map((item, i) => (
                    <li key={i} className="flex gap-2 items-start">
                      <span className="text-militar font-black mt-0.5">●</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4">
                  Para exercer seus direitos, entre em contato pelo WhatsApp ou e-mail:{' '}
                  <a href="mailto:privacidade@forcabrasil.com.br" className="text-militar font-bold hover:underline">
                    privacidade@forcabrasil.com.br
                  </a>
                </p>
              </PolicySection>

              <PolicySection title="5. Cookies">
                <p>
                  Utilizamos cookies estritamente necessários para o funcionamento da loja (carrinho,
                  autenticação). Não utilizamos cookies de rastreamento publicitário de terceiros.
                </p>
              </PolicySection>

              <PolicySection title="6. Segurança">
                <p>
                  Todos os dados são transmitidos via HTTPS/TLS. Dados de pagamento são processados
                  exclusivamente pelo gateway (Mercado Pago) — a Força Brasil não armazena dados de cartão.
                </p>
              </PolicySection>
            </div>
          )}

          {/* --- TROCAS E DEVOLUÇÕES --- */}
          {activeTab === 'devolucoes' && (
            <div className="space-y-8">
              <div className="p-4 bg-green-50 border-l-4 border-green-500 mb-8">
                <p className="text-green-800 font-black text-[10px] uppercase tracking-widest">
                  Conforme o Código de Defesa do Consumidor (Art. 49 — CDC), você tem até 7 dias para
                  desistir de uma compra realizada online.
                </p>
              </div>

              <PolicySection title="1. Prazo de Arrependimento (7 dias)">
                <p>
                  Você pode solicitar a devolução de qualquer produto não utilizado e em sua embalagem
                  original no prazo de <strong>7 dias corridos</strong> após o recebimento, sem necessidade
                  de justificativa. O valor será estornado integralmente, incluindo o frete.
                </p>
              </PolicySection>

              <PolicySection title="2. Como solicitar a devolução?">
                <ol className="list-none space-y-3 mt-2">
                  {[
                    'Entre em contato via WhatsApp ou e-mail com o número do pedido.',
                    'Nossa equipe enviará a etiqueta de devolução gratuita em até 1 dia útil.',
                    'Embale o produto com segurança e coloque a etiqueta.',
                    'Após o recebimento e conferência (até 5 dias úteis), o estorno será processado.',
                  ].map((item, i) => (
                    <li key={i} className="flex gap-3 items-start">
                      <span className="w-6 h-6 rounded-full bg-militar text-white text-[10px] font-black flex items-center justify-center flex-shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </PolicySection>

              <PolicySection title="3. Produtos com Defeito (Garantia)">
                <p>
                  Garantimos todos os produtos contra defeitos de fabricação pelo prazo legal de{' '}
                  <strong>90 dias para produtos não-duráveis e 180 dias para duráveis</strong>. Constatado
                  defeito, realizaremos a troca pelo mesmo produto ou reembolso integral.
                </p>
              </PolicySection>

              <PolicySection title="4. Exceções — O que NÃO pode ser devolvido">
                <ul className="list-none space-y-2 mt-2">
                  {[
                    'Produtos com sinais de uso, lavagem ou alteração',
                    'Produtos sob medida ou personalizados',
                    'Itens de higienização abertos (meias, palmilhas)',
                    'Produtos de uso restrito — sujeitos a análise de devolução',
                  ].map((item, i) => (
                    <li key={i} className="flex gap-2 items-start text-gray-600">
                      <span className="text-escarlate font-black mt-0.5">✕</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </PolicySection>

              <PolicySection title="5. Prazo de Reembolso">
                <p>
                  Após aprovação da devolução:
                </p>
                <ul className="list-none space-y-2 mt-2">
                  {[
                    'Pix: até 1 dia útil',
                    'Cartão de Crédito: até 2 faturas subsequentes (prazo da operadora)',
                    'Boleto: até 5 dias úteis via depósito bancário',
                  ].map((item, i) => (
                    <li key={i} className="flex gap-2 items-start">
                      <span className="text-militar font-black mt-0.5">●</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </PolicySection>
            </div>
          )}
        </div>

        {/* Contact CTA */}
        <div className="mt-8 bg-white p-6 border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-black uppercase text-sm text-gray-900">Ficou com dúvidas?</p>
            <p className="text-gray-400 font-medium text-sm">Nossa equipe está pronta para ajudar.</p>
          </div>
          <a
            href="https://wa.me/5548999999999?text=Olá! Tenho uma dúvida sobre as políticas da Força Brasil."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] text-white font-black px-6 py-3 uppercase tracking-widest text-[10px] hover:bg-green-600 transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            💬 Falar pelo WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

const PolicySection = ({ title, children }) => (
  <div>
    <h2 className="text-sm font-black uppercase tracking-widest text-gray-900 mb-4 border-l-4 border-militar pl-4">
      {title}
    </h2>
    <div className="text-gray-600 font-medium leading-relaxed text-sm pl-5">
      {children}
    </div>
  </div>
);

export default Policies;
