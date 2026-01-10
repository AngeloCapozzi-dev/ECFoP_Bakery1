
import React from 'react';
import { Section } from '../types';

interface NavbarProps {
  currentSection: Section;
  onNavigate: (section: Section) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentSection, onNavigate }) => {
  const navItems = [
    { id: Section.HOME, label: 'Home' },
    { id: Section.PRODUCTS, label: 'Prodotti' },
    { id: Section.ABOUT, label: 'Chi Siamo' },
    { id: Section.AI_ASSISTANT, label: 'Chiedi all\'AI' },
    { id: Section.CONTACT, label: 'Contatti' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-orange-100 px-6 py-4 shadow-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div 
          className="flex items-center space-x-2 cursor-pointer"
          onClick={() => onNavigate(Section.HOME)}
        >
          <div className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center text-white font-bold text-xl">V</div>
          <span className="text-xl font-bold tracking-tight text-orange-950">ECFoP <span className="text-orange-600">Velasca</span></span>
        </div>
        
        <div className="hidden md:flex space-x-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`text-sm font-semibold transition-colors duration-200 ${
                currentSection === item.id 
                ? 'text-orange-600' 
                : 'text-slate-600 hover:text-orange-400'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="md:hidden">
            {/* Mobile menu toggle would go here */}
            <button className="text-orange-900">Menu</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
