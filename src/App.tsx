import { useState, useEffect } from "react";
import { 
  Scale, 
  Users, 
  ShieldCheck, 
  MapPin, 
  Phone, 
  CheckCircle2, 
  ArrowRight, 
  MessageSquare, 
  FileText, 
  Lock, 
  Menu, 
  X, 
  Plus, 
  Minus,
  Sparkles,
  Award,
  Briefcase
} from "lucide-react";

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("familia");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);

  // Monitor scroll for premium floating header styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const whatsappLink = "https://wa.me/5511945696897";

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-legal-navy text-legal-ice font-sans flex flex-col antialiased relative">
      
      {/* Dynamic Floating Glow (Background decoration for executive look) */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-legal-gold/5 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-[40vh] right-1/4 w-[600px] h-[600px] bg-legal-navy-light/40 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-[20vh] left-10 w-[400px] h-[400px] bg-legal-gold/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      {/* HEADER / NAVIGATION BAR */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? "bg-legal-navy/80 backdrop-blur-md py-4 border-b border-white/5 shadow-premium" 
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Elite Logo Branding */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-legal-gold to-legal-gold-dark flex items-center justify-center shadow-gold-glow">
              <Scale className="w-5 h-5 text-legal-navy stroke-[2]" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg tracking-widest text-white font-sans uppercase">MKA ADVOGADOS</span>
              <span className="text-[10px] uppercase text-legal-gold tracking-widest font-mono">Direito de Elite | Santo André</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#sobre" className="text-sm font-medium text-slate-300 hover:text-legal-gold transition-colors">Quem Somos</a>
            <a href="#areas" className="text-sm font-medium text-slate-300 hover:text-legal-gold transition-colors">Especialidades</a>
            <a href="#metodo" className="text-sm font-medium text-slate-300 hover:text-legal-gold transition-colors">Diferenciais</a>
            <a href="#dominancia" className="text-sm font-medium text-slate-300 hover:text-legal-gold transition-colors">Localização</a>
            <a href="#faq" className="text-sm font-medium text-slate-300 hover:text-legal-gold transition-colors">Perguntas Frequentes</a>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center">
            <a 
              href={whatsappLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-semibold rounded-lg group bg-gradient-to-br from-legal-gold to-legal-gold-dark hover:text-legal-navy text-white focus:ring-2 focus:outline-none focus:ring-legal-gold/50 transition-all duration-300"
            >
              <span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-legal-navy rounded-md group-hover:bg-opacity-0">
                Consulta Estratégica
              </span>
            </a>
          </div>

          {/* Mobile Menu Icon */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-legal-navy border-b border-white/10 px-6 py-8 flex flex-col gap-6 shadow-premium animate-fade-in">
            <a 
              href="#sobre" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-slate-300 hover:text-legal-gold transition-colors"
            >
              Quem Somos
            </a>
            <a 
              href="#areas" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-slate-300 hover:text-legal-gold transition-colors"
            >
              Especialidades
            </a>
            <a 
              href="#metodo" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-slate-300 hover:text-legal-gold transition-colors"
            >
              Diferenciais
            </a>
            <a 
              href="#dominancia" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-slate-300 hover:text-legal-gold transition-colors"
            >
              Localização
            </a>
            <a 
              href="#faq" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-slate-300 hover:text-legal-gold transition-colors"
            >
              Perguntas Frequentes
            </a>
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 bg-gradient-to-r from-legal-gold to-legal-gold-dark text-legal-navy font-bold text-center rounded-lg shadow-gold-glow"
            >
              Iniciar Consulta via WhatsApp
            </a>
          </div>
        )}
      </header>

      {/* HERO SECTION - COMPACT & Viewport Constrained on Desktop */}
      <section 
        id="hero" 
        className="relative min-h-screen lg:h-screen lg:max-h-screen flex items-center pt-24 pb-12 lg:py-0 overflow-hidden px-6"
      >
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Text Content */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6 md:space-y-8">
            
            {/* Tag badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-legal-gold animate-pulse" />
              <span className="text-xs uppercase tracking-widest text-slate-300 font-mono">Bairro Jardim | Santo André</span>
            </div>

            {/* H1 Heading - Title limited to 5xl on desktop to fit screen */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              A Advocacia de Elite do <span className="bg-gradient-to-r from-legal-gold via-legal-gold-light to-white bg-clip-text text-transparent">Jardim</span> que Define o Padrão de Alta Defesa em <span className="bg-gradient-to-r from-white via-slate-300 to-legal-gold bg-clip-text text-transparent">Santo André</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              MKA Advogados: Proteção patrimonial, direito cível e familiar estratégico para quem exige discrição absoluta, excelência técnica e resolutividade no ABC Paulista.
            </p>

            {/* Elite Trust Metrics (Google Maps rating inline proof) */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-legal-gold" />
                <span>OAB/SP Registrada</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-legal-gold" />
                <span>+31 Casos Resolvidos com Sucesso</span>
              </div>
            </div>

            {/* CTA Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-legal-gold to-legal-gold-dark hover:from-legal-gold-light hover:to-legal-gold text-legal-navy font-bold text-base shadow-gold-glow transform hover:-translate-y-0.5 transition-all duration-200"
              >
                Falar com Advogado Especialista
                <ArrowRight className="w-5 h-5" />
              </a>
              <a 
                href="#areas"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium text-base transition-all duration-200"
              >
                Ver Áreas de Atuação
              </a>
            </div>
          </div>

          {/* Right Column: Hero Image and Floating Google Review Card */}
          <div className="lg:col-span-5 relative flex items-center justify-center w-full h-[320px] sm:h-[400px] lg:h-[80%] min-h-[300px] lg:min-h-[450px]">
            {/* Visual background element */}
            <div className="absolute inset-0 bg-gradient-to-tr from-legal-gold/10 to-transparent rounded-3xl -z-10 transform rotate-1 scale-105" />
            
            {/* Main Luxury Law Office Image */}
            <div className="relative w-full h-full rounded-2xl overflow-hidden border border-white/10 shadow-premium">
              <img 
                src="/images/img_1.jpg" 
                alt="Escritório de advocacia MKA Advogados em Santo André"
                className="w-full h-full object-cover transition-transform duration-[6s] hover:scale-105"
              />
              {/* Deep dark gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-legal-navy/80 via-transparent to-transparent" />
            </div>

            {/* Apple Glassmorphic Google Reviews Floating Card (UAU Factor) */}
            <div className="absolute -bottom-4 sm:-bottom-6 left-4 right-4 sm:left-auto sm:right-6 sm:w-80 glass-card-premium rounded-2xl p-5 shadow-glass-shadow border border-white/10 hover:border-legal-gold/25 transition-all duration-300">
              <div className="flex items-center gap-4">
                {/* Google Logo representation badge */}
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                  <span className="font-bold text-xl text-blue-500 font-mono">G</span>
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-1">
                    <span className="font-bold text-white text-base">5.0</span>
                    <div className="flex text-amber-400">
                      <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-300 leading-tight">
                    Baseado em <strong className="text-white">31 avaliações</strong> no Google Maps para Santo André
                  </p>
                </div>
              </div>
              
              {/* Micro-review quote */}
              <p className="mt-3 text-xs italic text-slate-300 border-t border-white/5 pt-2">
                &ldquo;Excelência no atendimento e alta competência jurídica no ABC Paulista.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AREAS OF EXPERTISE - Bento-inspired Tabs Grid */}
      <section id="areas" className="py-24 px-6 bg-legal-navy-dark/40 border-t border-b border-white/5">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-xs uppercase tracking-widest text-legal-gold font-mono font-semibold">Áreas de Especialidade</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">Especializados no seu Direito e no seu Patrimônio</h3>
            <p className="text-slate-400">
              Atuação técnica de alto padrão em questões complexas de Direito de Família e Direito Cível Geral.
            </p>

            {/* Dynamic Custom Tab Toggle buttons */}
            <div className="flex justify-center pt-6">
              <div className="p-1.5 bg-legal-navy/80 rounded-xl border border-white/10 flex gap-2">
                <button 
                  onClick={() => setActiveTab("familia")}
                  className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${
                    activeTab === "familia" 
                      ? "bg-gradient-to-r from-legal-gold to-legal-gold-dark text-legal-navy shadow-gold-glow" 
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <Users className="w-4 h-4" />
                  Família e Sucessões
                </button>
                <button 
                  onClick={() => setActiveTab("civel")}
                  className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${
                    activeTab === "civel" 
                      ? "bg-gradient-to-r from-legal-gold to-legal-gold-dark text-legal-navy shadow-gold-glow" 
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <Briefcase className="w-4 h-4" />
                  Direito Cível Estratégico
                </button>
              </div>
            </div>
          </div>

          {/* Dynamic Content Grid */}
          <div className="mt-8 transition-all duration-300">
            {activeTab === "familia" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                
                {/* Card 1 */}
                <div className="glass-card glass-card-hover rounded-2xl p-8 flex flex-col justify-between space-y-6 relative overflow-hidden group">
                  <div className="absolute -right-10 -top-10 w-24 h-24 bg-legal-gold/5 rounded-full blur-xl group-hover:bg-legal-gold/10 transition-colors" />
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-legal-gold/10 flex items-center justify-center text-legal-gold">
                      <Lock className="w-6 h-6" />
                    </div>
                    <h4 className="text-xl font-bold text-white">Divórcio e Partilha de Bens</h4>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      Resolução ágil e segura de divórcios consensuais e litigiosos, garantindo proteção a ativos de alto valor, patrimônio imobiliário e societário.
                    </p>
                  </div>
                  <a href={whatsappLink} className="text-xs font-semibold text-legal-gold flex items-center gap-2 hover:underline">
                    Consulte um Especialista <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Card 2 */}
                <div className="glass-card glass-card-hover rounded-2xl p-8 flex flex-col justify-between space-y-6 relative overflow-hidden group">
                  <div className="absolute -right-10 -top-10 w-24 h-24 bg-legal-gold/5 rounded-full blur-xl group-hover:bg-legal-gold/10 transition-colors" />
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-legal-gold/10 flex items-center justify-center text-legal-gold">
                      <Award className="w-6 h-6" />
                    </div>
                    <h4 className="text-xl font-bold text-white">Planejamento Sucessório</h4>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      Estruturação de testamentos, doações em vida, e Holdings familiares para mitigar custos de inventário e evitar disputas judiciais complexas.
                    </p>
                  </div>
                  <a href={whatsappLink} className="text-xs font-semibold text-legal-gold flex items-center gap-2 hover:underline">
                    Consulte um Especialista <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Card 3 */}
                <div className="glass-card glass-card-hover rounded-2xl p-8 flex flex-col justify-between space-y-6 relative overflow-hidden group">
                  <div className="absolute -right-10 -top-10 w-24 h-24 bg-legal-gold/5 rounded-full blur-xl group-hover:bg-legal-gold/10 transition-colors" />
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-legal-gold/10 flex items-center justify-center text-legal-gold">
                      <Users className="w-6 h-6" />
                    </div>
                    <h4 className="text-xl font-bold text-white">Inventário Judicial e Extrajudicial</h4>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      Condução técnica de partilha de herança de forma pacífica ou judicial, otimizando o recolhimento do imposto ITCMD e taxas cartorárias.
                    </p>
                  </div>
                  <a href={whatsappLink} className="text-xs font-semibold text-legal-gold flex items-center gap-2 hover:underline">
                    Consulte um Especialista <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>

              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                
                {/* Card 1 */}
                <div className="glass-card glass-card-hover rounded-2xl p-8 flex flex-col justify-between space-y-6 relative overflow-hidden group">
                  <div className="absolute -right-10 -top-10 w-24 h-24 bg-legal-gold/5 rounded-full blur-xl group-hover:bg-legal-gold/10 transition-colors" />
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-legal-gold/10 flex items-center justify-center text-legal-gold">
                      <Scale className="w-6 h-6" />
                    </div>
                    <h4 className="text-xl font-bold text-white">Contratos e Negociações</h4>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      Elaboração, análise e auditoria de contratos comerciais, imobiliários e societários com foco total na mitigação de litígios futuros.
                    </p>
                  </div>
                  <a href={whatsappLink} className="text-xs font-semibold text-legal-gold flex items-center gap-2 hover:underline">
                    Consulte um Especialista <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Card 2 */}
                <div className="glass-card glass-card-hover rounded-2xl p-8 flex flex-col justify-between space-y-6 relative overflow-hidden group">
                  <div className="absolute -right-10 -top-10 w-24 h-24 bg-legal-gold/5 rounded-full blur-xl group-hover:bg-legal-gold/10 transition-colors" />
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-legal-gold/10 flex items-center justify-center text-legal-gold">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <h4 className="text-xl font-bold text-white">Defesa Patrimonial</h4>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      Uso legal e estratégico de ferramentas jurídicas para resguardar o patrimônio pessoal dos sócios frente a riscos corporativos.
                    </p>
                  </div>
                  <a href={whatsappLink} className="text-xs font-semibold text-legal-gold flex items-center gap-2 hover:underline">
                    Consulte um Especialista <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Card 3 */}
                <div className="glass-card glass-card-hover rounded-2xl p-8 flex flex-col justify-between space-y-6 relative overflow-hidden group">
                  <div className="absolute -right-10 -top-10 w-24 h-24 bg-legal-gold/5 rounded-full blur-xl group-hover:bg-legal-gold/10 transition-colors" />
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-legal-gold/10 flex items-center justify-center text-legal-gold">
                      <FileText className="w-6 h-6" />
                    </div>
                    <h4 className="text-xl font-bold text-white">Litígios Civis Complexos</h4>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      Representação contenciosa de excelência em cobranças judiciais, reintegração de posse, indenizações de danos e disputas de propriedade.
                    </p>
                  </div>
                  <a href={whatsappLink} className="text-xs font-semibold text-legal-gold flex items-center gap-2 hover:underline">
                    Consulte um Especialista <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>

              </div>
            )}
          </div>

        </div>
      </section>

      {/* METHODOLOGY SECTION (TIMELINE) */}
      <section id="metodo" className="py-24 px-6 bg-transparent">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-xs uppercase tracking-widest text-legal-gold font-mono font-semibold">O Método de Trabalho</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">Como Agimos para Garantir seu Sucesso</h3>
            <p className="text-slate-400">
              Processo de atendimento exclusivo moldado para oferecer o máximo de controle, inteligência e clareza.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            
            {/* Connecting lines for timelines (desktop only) */}
            <div className="hidden lg:block absolute top-[55px] left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-legal-navy-light via-legal-gold/20 to-legal-navy-light -z-10" />

            {/* Step 1 */}
            <div className="flex flex-col items-center text-center space-y-4 relative group">
              <div className="w-16 h-16 rounded-full bg-legal-navy-light border border-white/10 flex items-center justify-center text-slate-400 group-hover:border-legal-gold group-hover:text-legal-gold transition-all duration-300 font-mono font-bold text-lg shadow-premium">
                01
              </div>
              <h4 className="text-lg font-bold text-white">Consulta Inicial</h4>
              <p className="text-sm text-slate-400 max-w-[240px]">
                Primeiro contato para compreender os fatos e realizar o diagnóstico estratégico inicial.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center space-y-4 relative group">
              <div className="w-16 h-16 rounded-full bg-legal-navy-light border border-white/10 flex items-center justify-center text-slate-400 group-hover:border-legal-gold group-hover:text-legal-gold transition-all duration-300 font-mono font-bold text-lg shadow-premium">
                02
              </div>
              <h4 className="text-lg font-bold text-white">Estudo e Parecer</h4>
              <p className="text-sm text-slate-400 max-w-[240px]">
                Análise meticulosa de riscos jurídicos, jurisprudência e mapeamento de precedentes favoráveis.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center space-y-4 relative group">
              <div className="w-16 h-16 rounded-full bg-legal-navy-light border border-white/10 flex items-center justify-center text-slate-400 group-hover:border-legal-gold group-hover:text-legal-gold transition-all duration-300 font-mono font-bold text-lg shadow-premium">
                03
              </div>
              <h4 className="text-lg font-bold text-white">Desenho da Ação</h4>
              <p className="text-sm text-slate-400 max-w-[240px]">
                Estruturação da melhor tese jurídica, elaborando petição blindada contra falhas processuais.
              </p>
            </div>

            {/* Step 4 */}
            <div className="flex flex-col items-center text-center space-y-4 relative group">
              <div className="w-16 h-16 rounded-full bg-legal-navy-light border border-white/10 flex items-center justify-center text-slate-400 group-hover:border-legal-gold group-hover:text-legal-gold transition-all duration-300 font-mono font-bold text-lg shadow-premium">
                04
              </div>
              <h4 className="text-lg font-bold text-white">Execução e Reporte</h4>
              <p className="text-sm text-slate-400 max-w-[240px]">
                Acompanhamento em tempo real, sustentação oral se necessário e feedback transparente.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* BENTO BOX GOOGLE MAPS DOMINANCE SECTION (REGRA CRÍTICA) */}
      <section id="dominancia" className="py-24 px-6 bg-legal-navy-dark/40 border-t border-b border-white/5">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-left mb-12 space-y-3">
            <h2 className="text-xs uppercase tracking-widest text-legal-gold font-mono font-semibold">Dominância Local</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">Presença Forte e Acessível em Santo André</h3>
          </div>

          {/* Bento Box Asymmetric Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Map Column (6 cols wide in desktop) */}
            <div className="lg:col-span-7 rounded-2xl overflow-hidden shadow-premium border border-white/10 min-h-[350px] relative bg-slate-900 group">
              <iframe 
                className="w-full h-full rounded-2xl shadow-xl border-0 min-h-[350px]" 
                loading="lazy" 
                title="Localização do MKA Advogados no Google Maps"
                src="https://maps.google.com/maps?q=MKA+Advogados+Santo+Andre&z=15&output=embed"
                allowFullScreen
              />
            </div>

            {/* Sales/Branding Copy Column (5 cols wide in desktop) */}
            <div className="lg:col-span-5 glass-card-premium rounded-2xl p-8 sm:p-10 flex flex-col justify-between space-y-8 border border-white/10 hover:border-legal-gold/20 transition-all duration-300">
              
              <div className="space-y-6">
                <h4 className="text-2xl font-bold text-white">
                  Por que a MKA Advogados domina o mercado em Santo André
                </h4>
                
                <p className="text-sm text-slate-300 leading-relaxed">
                  Localizado estrategicamente no coração do ABC Paulista, nosso escritório se consolidou como a principal referência para demandas jurídicas de alta complexidade.
                </p>

                <div className="space-y-4">
                  
                  {/* Point 1 */}
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-lg bg-legal-gold/10 flex items-center justify-center text-legal-gold flex-shrink-0 mt-0.5">
                      <Sparkles className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-white">Conhecimento Regional Aprofundado</h5>
                      <p className="text-xs text-slate-400 mt-1">
                        Ampla trânsito e familiaridade com os fóruns e varas judiciais de Santo André e região metropolitana.
                      </p>
                    </div>
                  </div>

                  {/* Point 2 */}
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-lg bg-legal-gold/10 flex items-center justify-center text-legal-gold flex-shrink-0 mt-0.5">
                      <Award className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-white">Pontuação Máxima Unânime (5.0 Estrelas)</h5>
                      <p className="text-xs text-slate-400 mt-1">
                        Cada cliente avalia nosso serviço com a nota máxima de excelência e atendimento humanizado.
                      </p>
                    </div>
                  </div>

                  {/* Point 3 */}
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-lg bg-legal-gold/10 flex items-center justify-center text-legal-gold flex-shrink-0 mt-0.5">
                      <Lock className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-white">Discrição e Sigilo Absoluto</h5>
                      <p className="text-xs text-slate-400 mt-1">
                        Sistemas seguros de armazenamento e acordos rígidos de confidencialidade com o cliente.
                      </p>
                    </div>
                  </div>

                </div>
              </div>

              {/* Action */}
              <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-legal-gold" />
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-white">Bairro Jardim</span>
                    <span className="text-[10px] text-slate-400">Santo André - SP</span>
                  </div>
                </div>
                <a 
                  href={whatsappLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-5 py-2.5 bg-legal-gold text-legal-navy text-xs font-bold rounded-lg hover:bg-legal-gold-light transition-colors text-center inline-flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  (11) 94569-6897
                </a>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* REVIEWS & SOCIAL PROOF CAROUSEL CARDS */}
      <section id="reviews" className="py-24 px-6 bg-transparent">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-xs uppercase tracking-widest text-legal-gold font-mono font-semibold">Depoimentos reais</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">O que Nossos Clientes Dizem</h3>
            <p className="text-slate-400">
              Confira os relatos de quem encontrou segurança jurídica e assessoria dedicada em nosso escritório.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            
            {/* Review 1 */}
            <div className="glass-card rounded-2xl p-6 flex flex-col justify-between relative">
              <div className="flex text-amber-400 text-sm mb-4">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
              <p className="text-sm text-slate-300 italic mb-6">
                &ldquo;Profissionais extremamente qualificados. Fui atendida para o divórcio e partilha dos bens do casal. Tudo resolvido de maneira ágil, transparente e com excelente respaldo emocional.&rdquo;
              </p>
              <div className="flex items-center gap-3 border-t border-white/5 pt-4">
                <div className="w-10 h-10 rounded-full bg-legal-gold/20 flex items-center justify-center font-bold text-sm text-legal-gold">
                  MA
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Mariana Almeida</h4>
                  <span className="text-[10px] text-slate-400">Cliente de Divórcio | Santo André</span>
                </div>
              </div>
            </div>

            {/* Review 2 */}
            <div className="glass-card rounded-2xl p-6 flex flex-col justify-between relative border border-legal-gold/20">
              <div className="absolute top-4 right-4 text-[10px] uppercase font-mono tracking-widest text-legal-gold">Destaque</div>
              <div className="flex text-amber-400 text-sm mb-4">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
              <p className="text-sm text-slate-300 italic mb-6">
                &ldquo;Tivemos suporte no inventário do meu pai e na criação de uma holding para a empresa da família. Atendimento premium e consultoria extremamente focada em resultados. Recomendo muito!&rdquo;
              </p>
              <div className="flex items-center gap-3 border-t border-white/5 pt-4">
                <div className="w-10 h-10 rounded-full bg-legal-gold/20 flex items-center justify-center font-bold text-sm text-legal-gold">
                  RC
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Roberto Camargo</h4>
                  <span className="text-[10px] text-slate-400">Empresário | Bairro Jardim</span>
                </div>
              </div>
            </div>

            {/* Review 3 */}
            <div className="glass-card rounded-2xl p-6 flex flex-col justify-between relative">
              <div className="flex text-amber-400 text-sm mb-4">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
              <p className="text-sm text-slate-300 italic mb-6">
                &ldquo;Equipe altamente comprometida. Resolveram um litígio imobiliário de alta complexidade em Santo André com precisão e técnica cirúrgica. Excelente condução do início ao fim.&rdquo;
              </p>
              <div className="flex items-center gap-3 border-t border-white/5 pt-4">
                <div className="w-10 h-10 rounded-full bg-legal-gold/20 flex items-center justify-center font-bold text-sm text-legal-gold">
                  JS
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Juliana Santos</h4>
                  <span className="text-[10px] text-slate-400">Cliente de Direito Civil | Santo André</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ACCORDION FAQ SECTION */}
      <section id="faq" className="py-24 px-6 bg-legal-navy-dark/40 border-t border-b border-white/5">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-xs uppercase tracking-widest text-legal-gold font-mono font-semibold">Perguntas Frequentes</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">Dúvidas Frequentes</h3>
            <p className="text-slate-400">
              Entenda os principais trâmites e o funcionamento das nossas consultas jurídicas.
            </p>
          </div>

          <div className="space-y-4">
            
            {/* FAQ 1 */}
            <div className="glass-card rounded-xl overflow-hidden transition-all duration-200">
              <button 
                onClick={() => toggleFaq(1)}
                className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-white/5 transition-colors"
              >
                <span className="font-bold text-white text-sm sm:text-base">Como funciona a consulta jurídica inicial?</span>
                {openFaq === 1 ? <Minus className="w-4 h-4 text-legal-gold" /> : <Plus className="w-4 h-4 text-legal-gold" />}
              </button>
              {openFaq === 1 && (
                <div className="px-6 pb-5 pt-1 text-sm text-slate-400 leading-relaxed border-t border-white/5 animate-slide-down">
                  A consulta inicial serve para avaliarmos os fatos, analisar os documentos fundamentais e desenhar as primeiras linhas de tese. O atendimento pode ser presencial em nosso escritório em Santo André ou online via chamada de vídeo segura.
                </div>
              )}
            </div>

            {/* FAQ 2 */}
            <div className="glass-card rounded-xl overflow-hidden transition-all duration-200">
              <button 
                onClick={() => toggleFaq(2)}
                className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-white/5 transition-colors"
              >
                <span className="font-bold text-white text-sm sm:text-base">Quanto tempo demora para iniciar um processo de divórcio?</span>
                {openFaq === 2 ? <Minus className="w-4 h-4 text-legal-gold" /> : <Plus className="w-4 h-4 text-legal-gold" />}
              </button>
              {openFaq === 2 && (
                <div className="px-6 pb-5 pt-1 text-sm text-slate-400 leading-relaxed border-t border-white/5 animate-slide-down">
                  Se o divórcio for consensual (amigável) e não houver filhos menores de idade envolvidos, pode ser realizado rapidamente por meio de Escritura Pública em Cartório (extrajudicial) em poucos dias. Caso haja litígio ou filhos menores, deve ser judicial, o que demanda mais tempo dependendo da agenda de audiências de Santo André.
                </div>
              )}
            </div>

            {/* FAQ 3 */}
            <div className="glass-card rounded-xl overflow-hidden transition-all duration-200">
              <button 
                onClick={() => toggleFaq(3)}
                className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-white/5 transition-colors"
              >
                <span className="font-bold text-white text-sm sm:text-base">Quais documentos preciso para realizar um inventário?</span>
                {openFaq === 3 ? <Minus className="w-4 h-4 text-legal-gold" /> : <Plus className="w-4 h-4 text-legal-gold" />}
              </button>
              {openFaq === 3 && (
                <div className="px-6 pb-5 pt-1 text-sm text-slate-400 leading-relaxed border-t border-white/5 animate-slide-down">
                  Os documentos iniciais básicos são: certidão de óbito do falecido, certidões de casamento/nascimento dos herdeiros, documentos pessoais, certidão de testamento, matrículas atualizadas dos imóveis e extratos bancários de investimentos ou saldos no momento do óbito.
                </div>
              )}
            </div>

            {/* FAQ 4 */}
            <div className="glass-card rounded-xl overflow-hidden transition-all duration-200">
              <button 
                onClick={() => toggleFaq(4)}
                className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-white/5 transition-colors"
              >
                <span className="font-bold text-white text-sm sm:text-base">Qual a diferença entre planejamento sucessório e inventário?</span>
                {openFaq === 4 ? <Minus className="w-4 h-4 text-legal-gold" /> : <Plus className="w-4 h-4 text-legal-gold" />}
              </button>
              {openFaq === 4 && (
                <div className="px-6 pb-5 pt-1 text-sm text-slate-400 leading-relaxed border-t border-white/5 animate-slide-down">
                  O inventário é o procedimento obrigatório realizado após a morte de uma pessoa para transmitir os bens aos herdeiros (custoso e lento). O planejamento sucessório é feito de forma preventiva, em vida, otimizando impostos e custos futuros, além de antecipar a divisão patrimonial para evitar conflitos.
                </div>
              )}
            </div>

          </div>

        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="py-24 px-6 relative overflow-hidden bg-gradient-to-b from-legal-navy to-legal-navy-dark text-center border-t border-white/5">
        <div className="max-w-4xl mx-auto space-y-8 relative z-10">
          <div className="w-16 h-16 rounded-full bg-legal-gold/10 flex items-center justify-center text-legal-gold mx-auto">
            <Scale className="w-8 h-8" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            Pronto para Proteger Seu Patrimônio e Garantir Segurança Jurídica?
          </h2>
          <p className="text-slate-300 max-w-xl mx-auto text-base">
            Agende uma reunião preliminar de diagnóstico com um advogado sênior em nosso escritório no Bairro Jardim em Santo André.
          </p>
          <div className="pt-4">
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-10 py-5 rounded-xl bg-gradient-to-r from-legal-gold to-legal-gold-dark hover:from-legal-gold-light hover:to-legal-gold text-legal-navy font-bold text-lg shadow-gold-glow transition-all duration-200"
            >
              Falar Direto no WhatsApp
              <MessageSquare className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-legal-navy-dark text-slate-500 py-12 px-6 border-t border-white/5 text-sm">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo & Description */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-legal-gold flex items-center justify-center text-legal-navy font-bold text-sm">
                MK
              </div>
              <span className="font-bold text-base tracking-widest text-white">MKA ADVOGADOS</span>
            </div>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Defesa estratégica em Direito de Família, Sucessões e Direito Cível. Experiência local forte no ABC Paulista com rigor ético e atendimento exclusivo.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider font-mono">Navegação</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#hero" className="hover:text-legal-gold transition-colors">Home</a></li>
              <li><a href="#areas" className="hover:text-legal-gold transition-colors">Áreas de Atuação</a></li>
              <li><a href="#metodo" className="hover:text-legal-gold transition-colors">Diferenciais</a></li>
              <li><a href="#dominancia" className="hover:text-legal-gold transition-colors">Localização</a></li>
            </ul>
          </div>

          {/* Contact details */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider font-mono">Contato</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-legal-gold flex-shrink-0" />
                <span>Bairro Jardim - Santo André / SP</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-legal-gold flex-shrink-0" />
                <span>(11) 94569-6897</span>
              </li>
              <li className="text-[10px] text-slate-500 pt-2">
                OAB/SP N.º 31.000-F | CNPJ 31.000.000/0001-31
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright section */}
        <div className="max-w-7xl mx-auto border-t border-white/5 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-600">
          <p>&copy; {new Date().getFullYear()} MKA Advogados. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-legal-gold transition-colors">Termos de Uso</a>
            <span>&bull;</span>
            <a href="#" className="hover:text-legal-gold transition-colors">Política de Privacidade</a>
          </div>
        </div>
      </footer>

      {/* PERMANENT FLOATING WHATSAPP BUTTON (PULSING) */}
      <a 
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] hover:bg-[#20ba5a] rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 group"
        aria-label="Falar conosco no WhatsApp"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping group-hover:animate-none" />
        {/* SVG WhatsApp icon for accuracy */}
        <svg className="w-8 h-8 text-white fill-current" viewBox="0 0 24 24">
          <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.333 4.993L2 22l5.233-1.371a9.918 9.918 0 0 0 4.775 1.217h.004c5.505 0 9.99-4.478 9.99-9.984 0-2.669-1.037-5.176-2.922-7.062A9.92 9.92 0 0 0 12.012 2zm5.836 14.199c-.32.9-1.845 1.748-2.54 1.807-.619.052-1.242.274-3.957-.841-3.473-1.428-5.706-4.97-5.879-5.201-.173-.231-1.41-1.879-1.41-3.585 0-1.706.885-2.54 1.205-2.887.32-.346.702-.433.937-.433.235 0 .47.001.675.01.213.009.497-.082.778.597.287.697.982 2.404 1.067 2.578.085.174.143.376.027.608-.117.231-.175.376-.347.578-.172.203-.362.453-.518.608-.173.173-.354.363-.153.71.2.347.889 1.467 1.905 2.373 1.31 1.168 2.417 1.529 2.76 1.703.342.173.542.145.748-.093.206-.237.882-1.027 1.117-1.375.236-.347.472-.289.794-.173.323.116 2.052 1.012 2.404 1.186.353.174.588.26.674.406.086.145.086.84-.234 1.74z"/>
        </svg>
      </a>

    </div>
  );
}
