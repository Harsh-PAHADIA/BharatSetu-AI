import React from 'react';
import { useGlobalContext } from '../context/GlobalContext';
import { Globe } from 'lucide-react';

export default function LanguageToggle() {
  const { language, changeLanguage } = useGlobalContext();
  const languages = ['English', 'Hindi', 'Tamil', 'Bengali'];

  return (
    <div className="relative group">
      <button className="flex items-center space-x-1 p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition">
        <Globe size={20} />
        <span className="hidden lg:inline text-sm font-medium">{language}</span>
      </button>
      <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-slate-800 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 border border-slate-200 dark:border-slate-700">
        <div className="py-1">
          {languages.map(lang => (
            <button
              key={lang}
              onClick={() => changeLanguage(lang)}
              className={`block w-full text-left px-4 py-2 text-sm ${language === lang ? 'bg-primary-saffron/10 text-primary-saffron font-semibold' : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'}`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
