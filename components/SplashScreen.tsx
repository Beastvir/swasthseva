import { Loader2 } from "lucide-react";

export function SplashScreen() {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Complex Background with Gradient Overlay */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-[#F57C00] via-[#FFB74D] to-[#F57C00]"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(245, 124, 0, 0.95) 0%, rgba(255, 183, 77, 0.85) 50%, rgba(245, 124, 0, 0.95) 100%)`
        }}
      />
      
      {/* Decorative Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="health-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <circle cx="25" cy="25" r="2" fill="white" />
              <circle cx="75" cy="75" r="2" fill="white" />
              <path d="M50 30 L50 45 M42.5 37.5 L57.5 37.5" stroke="white" strokeWidth="3" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#health-pattern)" />
        </svg>
      </div>
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-8">
        {/* Ministry Logo */}
        <div className="absolute top-8 right-8">
          <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
            <p className="text-white text-xs">SIH 2025</p>
          </div>
        </div>
        
        {/* App Logo */}
        <div className="flex flex-col items-center gap-8">
          <div className="bg-white rounded-3xl p-8 shadow-2xl">
            <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="60" cy="60" r="50" fill="#F57C00" />
              <path d="M60 30 L60 60 M40 50 L80 50" stroke="white" strokeWidth="8" strokeLinecap="round" />
              <circle cx="60" cy="75" r="8" fill="white" />
            </svg>
          </div>
          
          <div className="text-center">
            <h1 className="text-white text-4xl mb-2">SwasthSeva</h1>
            <p className="text-white/90 text-lg">स्वास्थ्य सेवा</p>
            <p className="text-white/80 mt-2">Offline-First Healthcare</p>
          </div>
        </div>
        
        {/* Loading Spinner */}
        <div className="mt-16">
          <Loader2 className="w-10 h-10 text-white animate-spin" />
        </div>
      </div>
    </div>
  );
}
