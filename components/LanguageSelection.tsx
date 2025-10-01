import { useState } from "react";
import { Button } from "./ui/button";
import { Check } from "lucide-react";

const languages = [
  { code: "hi", name: "हिन्दी", nativeName: "हिन्दी" },
  { code: "en", name: "English", nativeName: "English" },
  { code: "mr", name: "Marathi", nativeName: "मराठी" },
  { code: "bn", name: "Bengali", nativeName: "বাংলা" },
  { code: "ta", name: "Tamil", nativeName: "தமிழ்" },
  { code: "te", name: "Telugu", nativeName: "తెలుగు" },
];

interface LanguageSelectionProps {
  onContinue: (language: string) => void;
}

export function LanguageSelection({ onContinue }: LanguageSelectionProps) {
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Complex Background with Cultural Motifs */}
      <div 
        className="absolute inset-0"
        style={{
          background: `linear-gradient(135deg, rgba(46, 125, 50, 0.5) 0%, rgba(25, 118, 210, 0.5) 100%)`,
        }}
      />
      
      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="cultural-pattern" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
              <circle cx="40" cy="40" r="20" fill="none" stroke="currentColor" strokeWidth="1" />
              <circle cx="40" cy="40" r="10" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cultural-pattern)" />
        </svg>
      </div>
      
      {/* Content */}
      <div className="relative z-10 flex flex-col h-screen px-6 py-8 max-w-md mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl mb-2">Select Language</h1>
          <h2 className="text-2xl text-[#F57C00]">भाषा चुनें</h2>
          <p className="text-muted-foreground mt-2">Choose your preferred language</p>
        </div>
        
        {/* Language Grid */}
        <div className="flex-1 overflow-auto">
          <div className="grid grid-cols-2 gap-4">
            {languages.map((language) => (
              <button
                key={language.code}
                onClick={() => setSelectedLanguage(language.code)}
                className={`
                  relative bg-white rounded-2xl p-6 min-h-[120px] flex flex-col items-center justify-center
                  transition-all duration-200 shadow-md hover:shadow-lg active:scale-95
                  ${selectedLanguage === language.code 
                    ? 'ring-4 ring-[#F57C00] ring-offset-2' 
                    : 'ring-1 ring-gray-200'
                  }
                `}
              >
                <div className="text-2xl mb-2">{language.nativeName}</div>
                {selectedLanguage === language.code && (
                  <div className="absolute top-3 right-3 bg-[#F57C00] rounded-full p-1">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
        
        {/* Continue Button */}
        <div className="mt-6 pt-4">
          <Button
            className="w-full h-14 bg-[#F57C00] hover:bg-[#E65100] text-white rounded-xl text-lg"
            disabled={!selectedLanguage}
            onClick={() => selectedLanguage && onContinue(selectedLanguage)}
          >
            Continue / जारी रखें
          </Button>
        </div>
      </div>
    </div>
  );
}
