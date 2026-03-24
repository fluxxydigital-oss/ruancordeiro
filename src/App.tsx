import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Trophy, Calendar, CheckCircle, Instagram, Phone, ArrowRight, Star } from 'lucide-react';

export default function App() {
  const handleWhatsAppSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const nome = formData.get('nome');
    const objetivo = formData.get('objetivo');
    const text = `Olá! Meu nome é ${nome}. Meu objetivo é: ${objetivo}. Gostaria de agendar uma consulta.`;
    window.open(`https://wa.me/5521969939692?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900 selection:bg-emerald-200">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              RC
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight">Dr. Ruan Cordeiro</h1>
              <p className="text-xs text-stone-500 font-medium tracking-wider uppercase">Nutricionista & Personal</p>
            </div>
          </div>
          <a
            href="https://wa.me/5521969939692?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20consulta."
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-full font-medium transition-colors shadow-sm shadow-emerald-600/20"
          >
            Agendar Consulta
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-12 pb-20 sm:pt-24 sm:pb-32 lg:pb-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-2xl"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-sm font-medium mb-6">
                  <MapPin className="w-4 h-4" />
                  Atendimento no Rio de Janeiro & Online
                </div>
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-stone-900 mb-6 leading-[1.1]">
                  Te ajudo a perder <span className="text-emerald-600">10Kg ou +</span> sem ter medo de comer.
                </h1>
                <p className="text-lg sm:text-xl text-stone-600 mb-8 leading-relaxed max-w-xl">
                  Descubra como alcançar o corpo dos seus sonhos com uma metodologia que une nutrição inteligente e treinamento personalizado, sem dietas restritivas.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="https://wa.me/5521969939692?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20consulta."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all shadow-lg shadow-emerald-600/30 hover:shadow-emerald-600/40 hover:-translate-y-0.5"
                  >
                    Quero Transformar Meu Corpo
                    <ArrowRight className="w-5 h-5" />
                  </a>
                  <a
                    href="#metodo"
                    className="flex items-center justify-center gap-2 bg-white hover:bg-stone-100 text-stone-700 border border-stone-200 px-8 py-4 rounded-full font-semibold text-lg transition-colors"
                  >
                    Conhecer o Método
                  </a>
                </div>
                

              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative lg:ml-auto"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-emerald-100 to-emerald-50 rounded-[3rem] transform rotate-3 scale-105 -z-10"></div>
                <img
                  src="/foto-hero.jpg"
                  alt="Dr. Ruan Cordeiro"
                  className="rounded-[3rem] shadow-2xl object-cover w-full max-w-md mx-auto lg:max-w-none aspect-[4/5]"
                />
                

              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="metodo" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 mb-4">Consultas e Consultoria</h2>
              <p className="text-lg text-stone-600">
                Atendimento completo unindo nutrição e treinamento físico para garantir que você alcance seus objetivos de forma saudável e sustentável.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-stone-50 rounded-3xl p-8 sm:p-10 border border-stone-100 hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                  <Calendar className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-stone-900 mb-4">Atendimento Presencial</h3>
                <p className="text-stone-600 mb-6">
                  Avaliação física completa, bioimpedância, plano alimentar individualizado e prescrição de treinos no Rio de Janeiro.
                </p>
                <ul className="space-y-3 mb-8">
                  {['Avaliação corporal detalhada', 'Plano alimentar personalizado', 'Ajustes de treino', 'Acompanhamento de perto'].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-stone-700">
                      <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-stone-50 rounded-3xl p-8 sm:p-10 border border-stone-100 hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                  <Phone className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-stone-900 mb-4">Consultoria Online</h3>
                <p className="text-stone-600 mb-6">
                  Transforme seu corpo de qualquer lugar do mundo. Suporte contínuo, plano alimentar e de treinos na palma da sua mão.
                </p>
                <ul className="space-y-3 mb-8">
                  {['Videochamada inicial', 'Aplicativo exclusivo', 'Suporte via WhatsApp', 'Atualizações mensais'].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-stone-700">
                      <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Location & CTA */}
        <section id="agendar" className="py-24 bg-stone-900 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[url('https://picsum.photos/seed/gym-texture/1920/1080')] bg-cover bg-center mix-blend-overlay"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl sm:text-5xl font-bold mb-6">Pronto para dar o primeiro passo?</h2>
                <p className="text-xl text-stone-400 mb-10">
                  Agende sua consulta agora e descubra como perder 10Kg ou mais comendo o que você gosta.
                </p>
                
                <div className="space-y-6 mb-10">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-stone-800 rounded-full flex items-center justify-center shrink-0">
                      <MapPin className="w-6 h-6 text-emerald-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-1">Endereço (Presencial)</h4>
                      <p className="text-stone-400 leading-relaxed">
                        Edifício West Tower<br />
                        Rua Professor Castilho, 431 - sala 528<br />
                        Campo Grande, Rio de Janeiro - RJ<br />
                        CEP: 23045-060
                      </p>
                    </div>
                  </div>
                </div>

                <a 
                  href="https://wa.me/5521969939692?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20consulta."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-stone-900 px-8 py-4 rounded-full font-bold text-lg transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  Agendar via WhatsApp
                </a>
              </div>

              <div className="bg-stone-800 p-8 sm:p-10 rounded-3xl border border-stone-700">
                <h3 className="text-2xl font-bold mb-6">Deixe seus dados</h3>
                <form className="space-y-4" onSubmit={handleWhatsAppSubmit}>
                  <div>
                    <label className="block text-sm font-medium text-stone-400 mb-1">Nome Completo</label>
                    <input name="nome" type="text" required className="w-full bg-stone-900 border border-stone-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors" placeholder="Seu nome" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-400 mb-1">WhatsApp</label>
                    <input name="whatsapp" type="tel" required className="w-full bg-stone-900 border border-stone-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors" placeholder="(21) 99999-9999" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-400 mb-1">Qual seu principal objetivo?</label>
                    <select name="objetivo" className="w-full bg-stone-900 border border-stone-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors appearance-none">
                      <option value="Emagrecimento (Perder 10kg ou +)">Emagrecimento (Perder 10kg ou +)</option>
                      <option value="Hipertrofia (Ganho de massa)">Hipertrofia (Ganho de massa)</option>
                      <option value="Saúde e Qualidade de Vida">Saúde e Qualidade de Vida</option>
                      <option value="Outro">Outro</option>
                    </select>
                  </div>
                  <button type="submit" className="w-full bg-emerald-500 hover:bg-emerald-400 text-stone-900 px-8 py-4 rounded-xl font-bold text-lg transition-colors mt-4">
                    Enviar via WhatsApp
                  </button>
                  <p className="text-xs text-stone-500 text-center mt-4">
                    Você será redirecionado para o WhatsApp com seus dados preenchidos.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-stone-950 py-12 border-t border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-600 rounded flex items-center justify-center text-white font-bold text-sm">
              RC
            </div>
            <span className="text-stone-400 font-medium">Dr. Ruan Cordeiro</span>
          </div>
          <p className="text-stone-500 text-sm text-center md:text-left">
            © {new Date().getFullYear()} Dr. Ruan Cordeiro. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-stone-500 hover:text-emerald-400 transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
