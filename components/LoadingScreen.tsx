import React from 'react';
import { Loader2, BookOpen } from 'lucide-react';

const LoadingScreen: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-8 space-y-6">
      <div className="relative">
        <div className="absolute inset-0 bg-yellow-500/20 blur-xl rounded-full animate-pulse"></div>
        <BookOpen className="w-16 h-16 text-yellow-500 relative z-10 animate-bounce" />
      </div>
      
      <h2 className="text-3xl font-serif text-slate-100">Consultando os Arquivos Históricos...</h2>
      
      <div className="flex items-center space-x-3 text-slate-400">
        <Loader2 className="w-5 h-5 animate-spin" />
        <p className="text-sm font-light tracking-wide uppercase">
          A IA está compilando 130+ anos de história republicana
        </p>
      </div>

      <div className="max-w-md mt-8 p-4 bg-slate-800/50 rounded-lg border border-slate-700">
        <p className="text-xs text-slate-500 italic">
          "A história é um profeta com o olhar voltado para trás: pelo que foi, e contra o que foi, anuncia o que será." — Eduardo Galeano
        </p>
      </div>
    </div>
  );
};

export default LoadingScreen;