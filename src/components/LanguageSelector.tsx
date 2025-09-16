import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Globe } from 'lucide-react';

interface Language {
  code: string;
  name: string;
  nativeName: string;
}

const languages: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
];

interface LanguageSelectorProps {
  onLanguageChange: (language: string) => void;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ onLanguageChange }) => {
  const [selectedLang, setSelectedLang] = useState('en');
  const [isOpen, setIsOpen] = useState(false);

  const handleLanguageChange = (langCode: string) => {
    setSelectedLang(langCode);
    onLanguageChange(langCode);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <Button
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        className="neumorphic-soft hover-lift flex items-center gap-2 text-galaksi-white border-galaksi-glass"
      >
        <Globe className="w-4 h-4" />
        {languages.find(lang => lang.code === selectedLang)?.nativeName}
      </Button>
      
      {isOpen && (
        <div className="absolute top-full mt-2 right-0 z-50 neumorphic rounded-xl p-2 min-w-[150px]">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleLanguageChange(lang.code)}
              className={`w-full text-left px-3 py-2 rounded-lg transition-all hover:bg-galaksi-glass ${
                selectedLang === lang.code 
                  ? 'bg-gradient-primary text-galaksi-white' 
                  : 'text-galaksi-muted hover:text-galaksi-white'
              }`}
            >
              <div className="font-medium">{lang.nativeName}</div>
              <div className="text-xs opacity-70">{lang.name}</div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};