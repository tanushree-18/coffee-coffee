import React from 'react';
import { Globe } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const LanguageSelector: React.FC = () => {
  const { state, dispatch } = useApp();

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिंदी' },
    { code: 'ta', name: 'தமிழ்' },
    { code: 'te', name: 'తెలుగు' },
    { code: 'bn', name: 'বাংলা' }
  ];

  const handleLanguageChange = (langCode: string) => {
    dispatch({ type: 'SET_LANGUAGE', payload: langCode });
  };

  return (
    <div className="relative group">
      <button className="flex items-center space-x-2 p-2 text-gray-700 hover:text-blue-600">
        <Globe className="w-5 h-5" />
        <span className="text-sm font-medium">
          {languages.find(l => l.code === state.currentLanguage)?.name || 'English'}
        </span>
      </button>
      
      <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 min-w-32 z-50">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => handleLanguageChange(lang.code)}
            className={`block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 first:rounded-t-lg last:rounded-b-lg ${
              state.currentLanguage === lang.code ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
            }`}
          >
            {lang.name}
          </button>
        ))}
      </div>
    </div>
  );
};