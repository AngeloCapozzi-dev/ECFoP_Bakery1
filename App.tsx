// This is the main application component
import React, { useState } from 'react';
import { Section } from './types';
import { PRODUCTS } from './constants.tsx';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import AIAssistant from './components/AIAssistant';

const App: React.FC = () => {
  const [currentSection, setCurrentSection] = useState<Section>(Section.HOME);

  const BackButton = () => (
    <button 
      onClick={() => setCurrentSection(Section.HOME)}
      className="mb-8 flex items-center text-orange-600 hover:text-orange-700 font-semibold transition-colors group"
    >
      <span className="mr-2 transform group-hover:-translate-x-1 transition-transform">←</span>
      Torna alla Home
    </button>
  );

  const renderHome = () => (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2072&auto=format&fit=crop" 
            alt="Bakery background"
            className="w-full h-full object-cover brightness-[0.4]"
          />
        </div>
        <div className="relative z-10 text-center text-white px-6 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in text-shadow-lg">ECFoP Velasca Bakery</h1>
          <p className="text-xl md:text-2xl mb-10 text-orange-50 font-light italic">
            L'arte della panificazione nel cuore di Vimercate. Il laboratorio didattico dove crescono i professionisti di domani.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <button 
              onClick={() => setCurrentSection(Section.PRODUCTS)}
              className="bg-orange-600 hover:bg-orange-700 text-white px-10 py-4 rounded-full text-lg font-bold transition-all transform hover:scale-105"
            >
              Scopri i Prodotti
            </button>
            <button 
              onClick={() => setCurrentSection(Section.AI_ASSISTANT)}
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-10 py-4 rounded-full text-lg font-bold transition-all"
            >
              Parla con l'AI
            </button>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Le Nostre Specialità</h2>
          <div className="h-1 w-20 bg-orange-600 mx-auto rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.slice(0, 3).map(p => <ProductCard key={p.id} product={p} />)}
        </div>
        <div className="mt-12 text-center">
            <button 
                onClick={() => setCurrentSection(Section.PRODUCTS)}
                className="text-orange-600 font-bold hover:text-orange-700 underline underline-offset-8"
            >
                Vedi tutto il menù →
            </button>
        </div>
      </section>

      {/* School Highlight */}
      <section className="bg-orange-50 py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 items-center gap-16">
          <div>
            <span className="text-orange-600 font-bold tracking-widest uppercase text-sm mb-4 block">Formazione Professionale</span>
            <h2 className="text-4xl font-bold text-slate-900 mb-6 italic">Passione, Farina e Futuro.</h2>
            <p className="text-slate-700 text-lg mb-8 leading-relaxed">
              Il laboratorio di Velasca è il cuore pulsante di ECFoP a Vimercate. Qui gli studenti imparano non solo a fare il pane, ma a rispettare i tempi della natura e l'importanza della qualità. Ogni prodotto che acquisti supporta il loro percorso formativo.
            </p>
            <button 
                onClick={() => setCurrentSection(Section.ABOUT)}
                className="bg-slate-900 text-white px-8 py-3 rounded-lg font-bold hover:bg-slate-800 transition-colors"
            >
              La nostra storia
            </button>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
            <img src="https://picsum.photos/seed/bakerylab/800/800" alt="Laboratorio Bakery" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>
    </div>
  );

  const renderProducts = () => (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-6">
      <BackButton />
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold mb-4">Il Menù del Giorno</h1>
        <p className="text-slate-600 max-w-2xl mx-auto">Prodotti freschi sfornati ogni mattina nel nostro laboratorio di Via De Amicis.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PRODUCTS.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );

  const renderAbout = () => (
    <div className="pt-32 pb-20 max-w-4xl mx-auto px-6">
      <BackButton />
      <h1 className="text-5xl font-bold mb-8 italic">Chi Siamo</h1>
      <div className="prose prose-lg text-slate-700 space-y-6">
        <p>
          ECFoP (Ente Cattolico Formazione Professionale) a Velasca, Vimercate, è un'istituzione dedicata alla crescita professionale dei giovani nel settore alimentare.
        </p>
        <div className="grid grid-cols-2 gap-4 py-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-orange-100">
                <span className="text-4xl font-bold text-orange-600 block mb-2">Tradizione</span>
                <span className="text-slate-500 font-bold uppercase text-xs tracking-wider">Artigianale</span>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-orange-100">
                <span className="text-4xl font-bold text-orange-600 block mb-2">Innovazione</span>
                <span className="text-slate-500 font-bold uppercase text-xs tracking-wider">Didattica</span>
            </div>
        </div>
        <p>
          Il nostro laboratorio didattico è un luogo dove si sperimenta e si impara l'arte della panificazione, della pasticceria e della rosticceria, seguendo i più alti standard di qualità e sicurezza alimentare.
        </p>
        <p>
          Situati nella frazione di Velasca, siamo orgogliosi di essere un punto di riferimento per Vimercate e per tutta la Brianza, formando i futuri artigiani del territorio.
        </p>
      </div>
    </div>
  );

  const renderContact = () => (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-6">
      <BackButton />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <div>
          <h1 className="text-5xl font-bold mb-8">Contatti</h1>
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="bg-orange-100 p-3 rounded-full text-orange-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              </div>
              <div>
                <h3 className="font-bold text-lg">Indirizzo</h3>
                <p className="text-slate-600">Via Edmondo De Amicis, Velasca<br/>20871 Vimercate (MB)</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-orange-100 p-3 rounded-full text-orange-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              </div>
              <div>
                <h3 className="font-bold text-lg">Orari Laboratorio</h3>
                <p className="text-slate-600">Lunedi - Venerdi: 08:00 - 15:30<br/>Sabato e Domenica: Chiuso</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-orange-100 p-3 rounded-full text-orange-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
              </div>
              <div>
                <h3 className="font-bold text-lg">Email & Tel</h3>
                <p className="text-slate-600">Email: info@ecfop.it<br/>Tel: +39 039 6084803</p>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-slate-200 rounded-3xl h-96 md:h-full min-h-[400px] overflow-hidden shadow-inner border border-slate-300">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2791.2462372545327!2d9.35249597639525!3d45.60503937107386!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4786b896a666e667%3A0x666e66e666e666e!2sVia%20Edmondo%20De%20Amicis%2C%20Velasca%20MB!5e0!3m2!1sit!2sit!4v1700000000000!5m2!1sit!2sit" 
            className="w-full h-full border-0" 
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (currentSection) {
      case Section.PRODUCTS: return renderProducts();
      case Section.ABOUT: return renderAbout();
      case Section.AI_ASSISTANT: return (
        <div className="pt-32 pb-20 px-6">
          <BackButton />
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-4 italic">Chiedi al Mastro</h1>
            <p className="text-slate-600">Consigli su lievitazione e ricette dal Bakery Lab di Velasca.</p>
          </div>
          <AIAssistant />
        </div>
      );
      case Section.CONTACT: return renderContact();
      default: return renderHome();
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar currentSection={currentSection} onNavigate={setCurrentSection} />
      
      <main>
        {renderContent()}
      </main>

      <footer className="bg-slate-900 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center text-white font-bold text-xl">V</div>
              <span className="text-2xl font-bold tracking-tight">ECFoP <span className="text-orange-600">Velasca</span></span>
            </div>
            <p className="text-slate-400 max-w-sm mb-6">
              Laboratorio didattico di panificazione e pasticceria. Formiamo il futuro dell'artigianato in Brianza.
            </p>
            <div className="flex space-x-4">
              {['Facebook', 'Instagram', 'LinkedIn'].map(social => (
                <a key={social} href="#" className="text-slate-400 hover:text-white transition-colors">{social}</a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-6">Navigazione</h4>
            <ul className="space-y-4 text-slate-400">
              <li><button onClick={() => setCurrentSection(Section.HOME)} className="hover:text-white transition-colors">Home</button></li>
              <li><button onClick={() => setCurrentSection(Section.PRODUCTS)} className="hover:text-white transition-colors">Prodotti</button></li>
              <li><button onClick={() => setCurrentSection(Section.ABOUT)} className="hover:text-white transition-colors">Chi Siamo</button></li>
              <li><button onClick={() => setCurrentSection(Section.CONTACT)} className="hover:text-white transition-colors">Contatti</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-6">Sede</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li>Via Edmondo De Amicis</li>
              <li>Fraz. Velasca, Vimercate (MB)</li>
              <li>Tel: +39 039 6084803</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} ECFoP Velasca - Laboratorio Didattico.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
