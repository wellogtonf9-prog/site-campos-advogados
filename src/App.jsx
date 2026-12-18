import React, { useState, useEffect, useCallback } from 'react';
// Importações de imagens locais
import aadv from './assets/aadv.jpg';
import cadv from './assets/cadv.jpg';
import campos from './assets/campos.jpg';
import { 
  Scale, 
  Gavel, 
  Users, 
  Phone, 
  Mail, 
  MapPin, 
  Menu, 
  X, 
  ChevronRight, 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  Instagram, 
  Facebook,
  ShieldCheck,
  Briefcase,
  UserCheck,
  Send,
  Loader2,
  AlertCircle,
  MessageCircle
} from 'lucide-react';

// --- CONFIGURAÇÃO DO EMAILJS (REST API) ---
// Os IDs ficam no arquivo .env (veja .env.example), fora do código.
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

// ─── Modal ──────────────────────────────────────────────────────────────────
const Modal = ({ isOpen, onClose, title, content }) => {
  // Fecha com ESC
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm"
      onClick={onClose}          // clique no fundo fecha
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-[80vh] flex flex-col relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-slate-200 flex justify-between items-center bg-slate-50 rounded-t-lg">
          <h3 id="modal-title" className="text-xl font-serif font-bold text-slate-900">{title}</h3>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-red-600 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 rounded"
            aria-label="Fechar modal"
          >
            <X size={24} />
          </button>
        </div>
        <div className="p-6 overflow-y-auto text-slate-600 leading-relaxed text-sm space-y-4">
          {content}
        </div>
        <div className="p-4 border-t border-slate-200 bg-slate-50 rounded-b-lg flex justify-end">
          <button 
            onClick={onClose}
            className="px-6 py-2 bg-red-700 text-white rounded-md hover:bg-red-800 transition-colors font-medium text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── Componente Principal ────────────────────────────────────────────────────
export default function App() {
  const [isScrolled, setIsScrolled]           = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeModal, setActiveModal]         = useState(null);
  const [formStatus, setFormStatus]           = useState('idle'); // idle | sending | success | error
  const [errorMessage, setErrorMessage]       = useState('');

  const [formData, setFormData] = useState({
    name:    '',
    email:   '',
    area:    'Direito Previdenciário',
    message: ''
  });

  // Scroll handler (throttled via rAF)
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Bloqueia scroll do body enquanto menu mobile estiver aberto
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  const scrollToSection = useCallback((id) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('sending');
    setErrorMessage('');

    const payload = {
      service_id:      EMAILJS_SERVICE_ID,
      template_id:     EMAILJS_TEMPLATE_ID,
      user_id:         EMAILJS_PUBLIC_KEY,
      template_params: {
        from_name:     formData.name,
        from_email:    formData.email,
        interest_area: formData.area,
        message:       formData.message
      }
    };

    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.text();
        throw new Error(`Falha na requisição ao EmailJS: ${errorData}`);
      }

      setFormStatus('success');
      setFormData({ name: '', email: '', area: 'Direito Previdenciário', message: '' });
      setTimeout(() => setFormStatus('idle'), 6000);
    } catch (error) {
      console.error('ERRO AO ENVIAR EMAIL:', error);
      setFormStatus('error');
      setErrorMessage('Ocorreu um erro ao enviar sua mensagem. Tente novamente ou fale conosco pelo WhatsApp.');
    }
  };

  // ─── Dados ─────────────────────────────────────────────────────────────────
  const services = [
    {
      title: "Direito Previdenciário",
      icon: <ShieldCheck className="w-8 h-8 text-red-700" />,
      description: "Garantindo seu futuro e seus direitos adquiridos após anos de trabalho.",
      items: ["Aposentadoria (Rural e Urbano)","Pensão por Morte","Auxílio-Doença","Salário-Maternidade","BPC-LOAS","Planejamento Previdenciário"]
    },
    {
      title: "Direito Trabalhista",
      icon: <Briefcase className="w-8 h-8 text-red-700" />,
      description: "Defesa dos direitos do trabalhador e equilíbrio nas relações laborais.",
      items: ["Rescisão Contratual","Contratos de Trabalho","Segurança do Trabalho","Discriminação no Ambiente","Litígios Coletivos","Reconhecimento de Vínculo"]
    },
    {
      title: "Direito do Consumidor",
      icon: <UserCheck className="w-8 h-8 text-red-700" />,
      description: "Proteção contra abusos e garantia de reparação por danos.",
      items: ["Taxas e Cobranças Indevidas","Nome Negativado","Juros Abusivos","Indenizações","Empréstimos Indevidos","Cobrança de Dívidas"]
    }
  ];

  const lawyers = [
    { name: "Dr. Antonio Raymundo Cicero Campos", role: "Advogado Fundador", oab: "OAB/BA 4339", image: aadv },
    { name: "Drª Caroline Muniz Campos Neves",    role: "Advogada Fundadora", oab: "OAB/BA 20.115", image: cadv }
  ];

  const navItems = ['Início','Sobre','Serviços','Equipe','Contato'];

  const termsContent = (
    <>
      <p>Bem-vindo ao site da Campos Advogados. Ao acessar e utilizar este site, você concorda com os seguintes termos e condições:</p>
      <ul className="list-disc pl-5 space-y-2 mt-2">
        <li><strong>Uso Informativo:</strong> O conteúdo deste site destina-se apenas a fins informativos e não constitui aconselhamento jurídico formal.</li>
        <li><strong>Propriedade Intelectual:</strong> Todo o conteúdo, design, logotipos e textos são de propriedade da Campos Advogados e estão protegidos pelas leis de direitos autorais.</li>
        <li><strong>Precisão das Informações:</strong> A legislação muda constantemente. Não garantimos que todas as informações estejam sempre perfeitamente atualizadas.</li>
        <li><strong>Links Externos:</strong> Não nos responsabilizamos pelo conteúdo ou políticas de sites de terceiros vinculados.</li>
      </ul>
    </>
  );

  const privacyContent = (
    <>
      <p>A Campos Advogados valoriza sua privacidade. Esta política descreve como tratamos suas informações:</p>
      <ul className="list-disc pl-5 space-y-2 mt-2">
        <li><strong>Coleta de Dados:</strong> Coletamos apenas as informações fornecidas voluntariamente (nome, e-mail, mensagem) para fins de comunicação.</li>
        <li><strong>Uso das Informações:</strong> Seus dados são usados exclusivamente para responder consultas e agendar atendimentos. Não compartilhamos com terceiros.</li>
        <li><strong>Segurança:</strong> Adotamos medidas para proteger suas informações contra acesso não autorizado.</li>
        <li><strong>Cookies:</strong> Este site pode usar cookies básicos para garantir seu funcionamento e melhorar a navegação.</li>
      </ul>
    </>
  );

  // ─── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="font-sans text-slate-800 bg-slate-50 antialiased selection:bg-red-100 selection:text-red-900 relative">

      {/* Botão WhatsApp Flutuante */}
      <a 
        href="https://wa.me/557491268187" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[40] bg-[#25D366] hover:bg-[#1ebd5a] text-white p-3 sm:p-4 rounded-full shadow-2xl transition-transform duration-300 hover:scale-110 flex items-center justify-center group"
        aria-label="Falar conosco no WhatsApp"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20 group-hover:opacity-40" aria-hidden="true" />
        <MessageCircle className="relative z-10 w-7 h-7 sm:w-8 sm:h-8" />
      </a>

      {/* Modais */}
      <Modal isOpen={activeModal === 'terms'}   onClose={() => setActiveModal(null)} title="Termos de Uso"            content={termsContent}   />
      <Modal isOpen={activeModal === 'privacy'} onClose={() => setActiveModal(null)} title="Política de Privacidade" content={privacyContent} />

      {/* ── Navegação ─────────────────────────────────────────────────────── */}
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-lg py-2' : 'bg-transparent py-4'
        }`}
        aria-label="Navegação principal"
      >
        <div className="container mx-auto px-4 sm:px-6 flex justify-between items-center gap-3">
          {/* Logo */}
          <div className="flex items-center gap-2 sm:gap-3 z-50 min-w-0">
            <img src="/logo.png" alt="Logo Campos Advogados" className="h-12 sm:h-16 w-auto object-contain flex-shrink-0" />
            <span className={`font-serif font-bold text-sm sm:text-lg xl:text-xl tracking-wide leading-tight whitespace-nowrap ${isScrolled && !isMobileMenuOpen ? 'text-slate-900' : 'text-white'}`}>
              CAMPOS CAMPOS <span className="text-red-600 block xl:inline">Advogados</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-8">
            {navItems.map((item) => (
              <button 
                key={item}
                onClick={() => scrollToSection(item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""))}
                className={`text-sm font-medium uppercase tracking-wider hover:text-red-500 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 rounded ${
                  isScrolled ? 'text-slate-600' : 'text-slate-200'
                }`}
              >
                {item}
              </button>
            ))}
            <a 
              href="https://wa.me/557491268187"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 bg-red-700 hover:bg-red-800 text-white rounded-sm font-medium transition-colors duration-300 flex items-center gap-2 shadow-md"
            >
              <Phone size={18} />
              Whatsapp
            </a>
          </div>

          {/* Botão menu mobile */}
          <button 
            className="lg:hidden flex-shrink-0 z-50 text-red-600 bg-white p-2 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Overlay */}
        <div className={`fixed inset-0 bg-slate-900/95 backdrop-blur-sm transform transition-transform duration-300 ease-in-out lg:hidden flex items-center justify-center ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <div className="flex flex-col items-center space-y-8 text-white">
            {navItems.map((item) => (
              <button 
                key={item}
                onClick={() => scrollToSection(item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""))}
                className="text-2xl font-serif hover:text-red-500 transition-colors focus:outline-none"
              >
                {item}
              </button>
            ))}
            <a 
              href="https://wa.me/557491268187"
              className="px-8 py-3 bg-red-700 text-white rounded-full font-medium shadow-lg hover:bg-red-600"
            >
              Falar no Whatsapp
            </a>
          </div>
        </div>
      </nav>

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <header id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-24">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
            alt="Fachada clássica com colunas de mármore"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900/60" aria-hidden="true" />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center md:text-left">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-900/40 border border-red-500/30 rounded-full mb-6 backdrop-blur-md">
              <Clock className="w-4 h-4 text-red-400" aria-hidden="true" />
              <span className="text-red-100 text-sm font-medium tracking-wide">+ de 50 anos de História</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight mb-6 drop-shadow-lg">
              Especialistas em Direito{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-300">
                Previdenciário, Trabalhista e Consumidor
              </span>
            </h1>

            <div className="flex flex-wrap gap-3 mb-8 justify-center md:justify-start">
              {[
                { Icon: ShieldCheck, label: 'Aposentadorias e Benefícios' },
                { Icon: Briefcase,   label: 'Causas Trabalhistas' },
                { Icon: UserCheck,  label: 'Indenizações e Defesa' },
              ].map(({ Icon, label }) => (
                <span key={label} className="flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-white text-sm backdrop-blur-sm font-medium">
                  <Icon size={16} className="text-red-400" aria-hidden="true" /> {label}
                </span>
              ))}
            </div>
            
            <div className="flex flex-col md:flex-row gap-4">
              <button 
                onClick={() => scrollToSection('contato')}
                className="px-8 py-4 bg-red-700 hover:bg-red-800 text-white font-semibold rounded-sm transition-all shadow-lg hover:shadow-red-600/30 text-center flex items-center justify-center gap-2 border-b-4 border-red-900 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-slate-900"
              >
                Falar com Advogado <ArrowRight size={20} aria-hidden="true" />
              </button>
              <button 
                onClick={() => scrollToSection('servicos')}
                className="px-8 py-4 bg-transparent border border-white/30 hover:bg-white/10 text-white font-semibold rounded-sm transition-all text-center focus:outline-none focus:ring-2 focus:ring-white/50"
              >
                Ver todos os serviços
              </button>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block" aria-hidden="true">
          <div className="w-8 h-12 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-red-500 rounded-full" />
          </div>
        </div>
      </header>

      {/* ── Sobre ─────────────────────────────────────────────────────────── */}
      <section id="sobre" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="w-full max-w-md lg:max-w-none lg:w-1/2 relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-red-100 rounded-tl-3xl -z-10" aria-hidden="true" />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-slate-100 rounded-br-3xl -z-10" aria-hidden="true" />
              <img 
                src={campos}
                alt="Ambiente interno do escritório Campos Advogados"
                className="rounded-lg shadow-2xl w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
            
            <div className="lg:w-1/2">
              <h4 className="text-red-700 font-bold uppercase tracking-widest text-sm mb-2">Nossa História</h4>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">Uma referência confiável para nossos clientes</h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Há mais de cinco décadas, a Campos Advogados tem sido um pilar de justiça e integridade. Desde o nosso início, nos comprometemos com a defesa intransigente dos direitos e interesses daqueles que confiam em nós para representá-los.
              </p>
              <p className="text-slate-600 mb-8 leading-relaxed">
                Nossa equipe é altamente qualificada e especializada em diversas áreas do direito. Com um compromisso firme com a excelência e a ética profissional, combinamos tradição com uma abordagem moderna e humana para resolver conflitos.
              </p>
              
              <ul className="space-y-4">
                {[
                  "Atendimento personalizado e humanizado",
                  "Equipe especializada e em constante atualização",
                  "Transparência em todas as etapas do processo"
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-red-700 flex-shrink-0" aria-hidden="true" />
                    <span className="text-slate-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Serviços ──────────────────────────────────────────────────────── */}
      <section id="servicos" className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h4 className="text-red-700 font-bold uppercase tracking-widest text-sm mb-2">Áreas de Atuação</h4>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">Soluções Jurídicas Completas</h2>
            <p className="text-slate-600">
              Atuamos com foco e especialização para garantir os melhores resultados nas esferas Previdenciária, Trabalhista e do Consumidor.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-xl lg:max-w-none mx-auto">
            {services.map((service, index) => (
              <article
                key={index}
                className="bg-white p-8 rounded-lg shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 border-t-4 border-t-transparent hover:border-t-red-700 hover:-translate-y-1 flex flex-col"
              >
                <div className="mb-6 bg-red-50 w-16 h-16 rounded-full flex items-center justify-center">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 font-serif">{service.title}</h3>
                <p className="text-slate-600 mb-6 text-sm leading-relaxed">{service.description}</p>
                <ul className="space-y-2 mb-6 flex-1">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-slate-700">
                      <ChevronRight className="w-4 h-4 text-red-500 flex-shrink-0" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <a 
                  href="https://wa.me/557491268187"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-red-700 font-semibold text-sm hover:text-red-900 transition-colors focus:outline-none focus:underline"
                >
                  Saiba mais <ArrowRight className="w-4 h-4 ml-1" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Equipe ────────────────────────────────────────────────────────── */}
      <section id="equipe" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h4 className="text-red-700 font-bold uppercase tracking-widest text-sm mb-2">Nosso Corpo Jurídico</h4>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">Advogados Associados</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-10 max-w-sm md:max-w-4xl mx-auto">
            {lawyers.map((lawyer, index) => (
              <div key={index} className="group relative overflow-hidden rounded-lg shadow-lg">
                <div className="h-96 lg:h-[28rem] bg-slate-200">
                  <img 
                    src={lawyer.image}
                    alt={`Foto de ${lawyer.name}`}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105 filter grayscale group-hover:grayscale-0"
                    loading="lazy"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-90" aria-hidden="true" />
                <div className="absolute bottom-0 left-0 p-5 lg:p-8 w-full">
                  <div className="h-1 w-12 bg-red-600 mb-3" aria-hidden="true" />
                  <h3 className="text-xl lg:text-2xl leading-snug font-serif font-bold text-white mb-1">{lawyer.name}</h3>
                  <p className="text-red-300 font-medium uppercase tracking-wider text-xs lg:text-sm">{lawyer.role}</p>
                  <p className="text-slate-300 text-xs lg:text-sm whitespace-nowrap">{lawyer.oab}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contato ───────────────────────────────────────────────────────── */}
      <section id="contato" className="py-20 bg-slate-900 text-white border-t-8 border-red-800">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            
            {/* Info de Contato */}
            <div>
              <h4 className="text-red-500 font-bold uppercase tracking-widest text-sm mb-2">Fale Conosco</h4>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">Pronto para defender seus direitos?</h2>
              <p className="text-slate-400 mb-10 leading-relaxed">
                Entre em contato para uma análise detalhada do seu caso. Estamos prontos para atendê-lo em nossas unidades.
              </p>

              <div className="space-y-6">

                {/* ── Endereços ── */}
                <div className="flex items-start gap-4">
                  <div className="bg-slate-800 p-3 rounded-lg text-red-500 flex-shrink-0">
                    <MapPin size={24} aria-hidden="true" />
                  </div>
                  <div className="space-y-4">
                    {/* Endereço 1 */}
                    <div>
                      <h5 className="font-bold text-base text-white mb-0.5">Senhor do Bonfim</h5>
                      <p className="text-slate-400 text-sm">Av. 02 de Julho, Nº 35 — Centro</p>
                      <p className="text-slate-400 text-sm">Senhor do Bonfim — BA</p>
                    </div>
                    {/* Endereço 2 — NOVO */}
                    <div>
                      <h5 className="font-bold text-base text-white mb-0.5">Filadélfia</h5>
                      <p className="text-slate-400 text-sm">Avenida ACM, s/n</p>
                      <p className="text-slate-400 text-sm">Filadélfia — BA</p>
                    </div>
                  </div>
                </div>

                {/* Telefone */}
                <div className="flex items-start gap-4">
                  <div className="bg-slate-800 p-3 rounded-lg text-red-500 flex-shrink-0">
                    <Phone size={24} aria-hidden="true" />
                  </div>
                  <div>
                    <h5 className="font-bold text-lg mb-1">Telefone / Whatsapp</h5>
                    <p className="text-slate-400 mb-2">+55 (74) 9 9126-8187</p>
                    <a 
                      href="https://wa.me/557491268187" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-red-400 hover:text-red-300 text-sm font-semibold flex items-center gap-1 focus:outline-none focus:underline"
                    >
                      Iniciar conversa no Whatsapp <ArrowRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="bg-slate-800 p-3 rounded-lg text-red-500 flex-shrink-0">
                    <Mail size={24} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h5 className="font-bold text-lg mb-1">E-mail</h5>
                    <a 
                      href="mailto:camposcampos@camposcampos.adv.br"
                      className="break-words text-slate-400 hover:text-red-300 transition-colors text-sm focus:outline-none focus:underline"
                    >
                      camposcampos@<wbr />camposcampos.adv.br
                    </a>
                  </div>
                </div>

                {/* Instagram — NOVO */}
                <div className="flex items-start gap-4">
                  <div className="bg-slate-800 p-3 rounded-lg text-red-500 flex-shrink-0">
                    <Instagram size={24} aria-hidden="true" />
                  </div>
                  <div>
                    <h5 className="font-bold text-lg mb-2">Instagram</h5>
                    <div className="space-y-1.5">
                      <a 
                        href="https://www.instagram.com/camposcamposadvogados/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-slate-400 hover:text-red-300 transition-colors text-sm group/ig focus:outline-none focus:underline"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 group-hover/ig:bg-red-300 transition-colors flex-shrink-0" aria-hidden="true" />
                        @camposcamposadvogados
                      </a>
                      <a 
                        href="https://www.instagram.com/carolcampos.adv/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-slate-400 hover:text-red-300 transition-colors text-sm group/ig focus:outline-none focus:underline"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 group-hover/ig:bg-red-300 transition-colors flex-shrink-0" aria-hidden="true" />
                        @carolcampos.adv
                      </a>
                    </div>
                  </div>
                </div>

              </div>

              {/* Redes sociais */}
              <div className="mt-10 pt-10 border-t border-slate-800 flex gap-4">
                <a 
                  href="https://www.instagram.com/camposcamposadvogados/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram @camposcamposadvogados"
                  className="bg-slate-800 hover:bg-red-700 p-3 rounded-full transition-colors text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  <Instagram size={20} aria-hidden="true" />
                </a>
                <a 
                  href="https://www.facebook.com/carolcamposadvv?locale=pt_BR"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook Campos Advogados"
                  className="bg-slate-800 hover:bg-red-700 p-3 rounded-full transition-colors text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  <Facebook size={20} aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Formulário */}
            <div className="bg-white rounded-lg p-6 sm:p-8 md:p-10 lg:self-start text-slate-800 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-red-600" aria-hidden="true" />
              <h3 className="text-2xl font-bold font-serif mb-6 text-slate-900">Fale conosco!</h3>
              
              {formStatus === 'success' ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle2 size={32} aria-hidden="true" />
                  </div>
                  <h4 className="text-2xl font-bold text-slate-900 mb-2">Mensagem Recebida!</h4>
                  <p className="text-slate-600">Agradecemos o contato. Nossa equipe jurídica analisará seu caso e retornará em breve.</p>
                </div>
              ) : (
                <form className="space-y-5" onSubmit={handleFormSubmit}>
                  
                  {formStatus === 'error' && (
                    <div role="alert" className="bg-red-50 text-red-700 p-4 rounded-md flex items-start gap-3 text-sm">
                      <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <p>{errorMessage}</p>
                    </div>
                  )}

                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">
                      Seu Nome Completo
                    </label>
                    <input 
                      id="name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-md border border-slate-300 focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none bg-slate-50 disabled:opacity-50 transition-colors"
                      placeholder="Digite seu nome"
                      required
                      autoComplete="name"
                      disabled={formStatus === 'sending'}
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
                      Seu Email
                    </label>
                    <input 
                      id="email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-md border border-slate-300 focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none bg-slate-50 disabled:opacity-50 transition-colors"
                      placeholder="exemplo@email.com"
                      required
                      autoComplete="email"
                      disabled={formStatus === 'sending'}
                    />
                  </div>

                  <div>
                    <label htmlFor="area" className="block text-sm font-medium text-slate-700 mb-1">
                      Área de Interesse
                    </label>
                    <select 
                      id="area"
                      name="area"
                      value={formData.area}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-md border border-slate-300 focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none bg-slate-50 disabled:opacity-50 transition-colors"
                      disabled={formStatus === 'sending'}
                    >
                      <option>Direito Previdenciário</option>
                      <option>Direito Trabalhista</option>
                      <option>Direito do Consumidor</option>
                      <option>Outros Assuntos</option>
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">
                      Mensagem
                    </label>
                    <textarea 
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-md border border-slate-300 focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none bg-slate-50 disabled:opacity-50 transition-colors resize-none"
                      placeholder="Descreva brevemente seu caso..."
                      required
                      disabled={formStatus === 'sending'}
                    />
                  </div>

                  <button 
                    type="submit"
                    disabled={formStatus === 'sending'}
                    className="w-full py-4 bg-red-700 hover:bg-red-800 active:bg-red-900 text-white font-bold rounded-md transition-colors shadow-lg mt-2 flex items-center justify-center gap-2 disabled:opacity-75 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                  >
                    {formStatus === 'sending' ? (
                      <>
                        <Loader2 className="animate-spin" size={20} aria-hidden="true" />
                        Enviando Mensagem...
                      </>
                    ) : (
                      <>
                        Enviar Solicitação
                        <Send size={18} aria-hidden="true" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
            
          </div>
        </div>
      </section>

      {/* ── Rodapé ────────────────────────────────────────────────────────── */}
      <footer className="bg-slate-950 text-slate-400 pt-10 pb-24 lg:pb-10 border-t border-slate-900 text-sm">
        <div className="container mx-auto px-6 flex flex-col lg:flex-row justify-between items-center gap-6">
          <div className="text-center lg:text-left">
            <h3 className="text-white font-serif font-bold text-lg mb-2">Campos Campos Advogados</h3>
            <p className="mb-2">
              ANTONIO CAMPOS E CAROLINE CAMPOS SOCIEDADE DE ADVOGADOS
              <br />
              CNPJ: 51.719.834/0001-92
            </p>
            <p className="flex flex-col md:flex-row md:items-center justify-center lg:justify-start gap-1 md:gap-2">
              <span>© {new Date().getFullYear()} Todos os direitos reservados.</span>
              <span className="hidden md:inline" aria-hidden="true">|</span>
              <span>
                Criado por{' '}
                <a
                  href="https://www.instagram.com/wellingtonf8/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-red-500 hover:text-red-400 transition-colors font-medium focus:outline-none focus:underline"
                >
                  Wellington Ferreira
                </a>
              </span>
            </p>
          </div>
          <nav aria-label="Links legais" className="flex gap-6 whitespace-nowrap lg:mr-20">
            <button
              onClick={() => setActiveModal('terms')}
              className="hover:text-red-500 transition-colors focus:outline-none focus:underline"
            >
              Termos de Uso
            </button>
            <button
              onClick={() => setActiveModal('privacy')}
              className="hover:text-red-500 transition-colors focus:outline-none focus:underline"
            >
              Política de Privacidade
            </button>
          </nav>
        </div>
      </footer>

    </div>
  );
}