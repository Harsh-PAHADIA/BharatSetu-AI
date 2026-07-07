import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, Type } from 'lucide-react';
import { useGlobalContext } from '../context/GlobalContext';
import LanguageToggle from './LanguageToggle';
import { translations } from '../utils/translations';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme, toggleLargeText, language } = useGlobalContext();
  
  const t = translations[language] || translations['English'];

  const navLinks = [
    { name: t.dashboard, path: '/dashboard' },
    { name: t.assistant, path: '/assistant' },
    { name: t.schemes, path: '/schemes' },
    { name: t.documents, path: '/documents' },
    { name: t.complaints, path: '/complaints' },
    { name: t.tracker, path: '/tracker' },
  ];

  const isActive = (path) => location.pathname === path || (path === '/dashboard' && location.pathname === '/');

  return (
    <nav className="sticky top-0 z-50 glass-card mx-4 mt-4 border-b-2 border-primary-saffron/20 dark:border-primary-saffron/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0">
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-500 via-yellow-500 to-green-600 dark:from-orange-400 dark:to-green-500">
                BharatSetu AI 🇮🇳
              </span>
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive(link.path)
                      ? 'bg-primary-blue/10 dark:bg-white/10 text-primary-saffron dark:text-primary-saffron'
                      : 'hover:bg-primary-blue/5 dark:hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-3">
            <LanguageToggle />
            <button onClick={toggleLargeText} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition" title="Toggle Large Text">
              <Type size={20} />
            </button>
            <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition" title="Toggle Theme">
              {theme === 'dark' ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-slate-700" />}
            </button>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md hover:bg-slate-200 dark:hover:bg-slate-700 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white/90 dark:bg-slate-800/90 backdrop-blur-md rounded-b-2xl absolute w-full left-0 border-b border-primary-saffron/20 shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  isActive(link.path) ? 'bg-primary-saffron/10 text-primary-saffron' : 'hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="flex items-center space-x-4 px-3 py-4 border-t border-slate-200 dark:border-slate-700 mt-2">
              <LanguageToggle />
              <button onClick={toggleLargeText} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700">
                <Type size={20} />
              </button>
              <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700">
                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
