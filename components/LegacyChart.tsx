import React, { useMemo } from 'react';
import { President, EconomicLegacyType } from '../types';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface LegacyChartProps {
  presidents: President[];
}

const LegacyChart: React.FC<LegacyChartProps> = ({ presidents }) => {
  const stats = useMemo(() => {
    const counts: Record<EconomicLegacyType, number> = {
      'positive_pop': 0,
      'positive_elite': 0,
      'negative': 0,
      'neutral': 0
    };

    presidents.forEach(p => {
       if (p.economicLegacyType) {
         counts[p.economicLegacyType]++;
       }
    });

    const total = presidents.length;
    return { counts, total };
  }, [presidents]);

  return (
    <div className="w-full max-w-4xl mx-auto mb-12 animate-fade-in bg-slate-900/50 p-6 rounded-xl border border-slate-800">
      <h3 className="text-center font-serif text-xl text-slate-200 mb-6">
        Balanço de Legados Econômicos
      </h3>
      
      <div className="flex w-full h-12 rounded-lg overflow-hidden mb-6 shadow-lg bg-slate-800">
        {stats.counts['positive_pop'] > 0 && (
          <div 
            className="h-full bg-emerald-600 transition-all duration-1000 flex flex-col items-center justify-center text-white hover:bg-emerald-500 relative group"
            style={{ width: `${(stats.counts['positive_pop'] / stats.total) * 100}%` }}
          >
             <span className="text-[10px] font-bold uppercase tracking-wider">População</span>
             <span className="text-xs font-bold">{Math.round((stats.counts['positive_pop'] / stats.total) * 100)}%</span>
          </div>
        )}
        {stats.counts['positive_elite'] > 0 && (
          <div 
            className="h-full bg-amber-500 transition-all duration-1000 flex flex-col items-center justify-center text-slate-900 hover:bg-amber-400 relative group"
            style={{ width: `${(stats.counts['positive_elite'] / stats.total) * 100}%` }}
          >
             <span className="text-[10px] font-bold uppercase tracking-wider opacity-80">Elite/Setorial</span>
             <span className="text-xs font-bold">{Math.round((stats.counts['positive_elite'] / stats.total) * 100)}%</span>
          </div>
        )}
        {stats.counts['neutral'] > 0 && (
          <div 
            className="h-full bg-slate-500 transition-all duration-1000 flex flex-col items-center justify-center text-white hover:bg-slate-400 relative group"
            style={{ width: `${(stats.counts['neutral'] / stats.total) * 100}%` }}
          >
             <span className="text-[10px] font-bold uppercase tracking-wider">Neutro</span>
             <span className="text-xs font-bold">{Math.round((stats.counts['neutral'] / stats.total) * 100)}%</span>
          </div>
        )}
        {stats.counts['negative'] > 0 && (
          <div 
            className="h-full bg-red-600 transition-all duration-1000 flex flex-col items-center justify-center text-white hover:bg-red-500 relative group"
            style={{ width: `${(stats.counts['negative'] / stats.total) * 100}%` }}
          >
            <span className="text-[10px] font-bold uppercase tracking-wider">Crise</span>
            <span className="text-xs font-bold">{Math.round((stats.counts['negative'] / stats.total) * 100)}%</span>
          </div>
        )}
      </div>

      {/* Legend Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
        <div className="flex items-start gap-3 p-2 rounded bg-emerald-900/20 border border-emerald-800/50">
           <div className="mt-1 p-1 bg-emerald-500 rounded-full text-slate-900"><TrendingUp size={12} /></div>
           <div>
              <strong className="block text-emerald-400">Bom para População</strong>
              <span className="text-slate-400">Crescimento c/ distribuição ou estabilidade. ({stats.counts['positive_pop']} mandatos)</span>
           </div>
        </div>
        <div className="flex items-start gap-3 p-2 rounded bg-amber-900/20 border border-amber-800/50">
           <div className="mt-1 p-1 bg-amber-500 rounded-full text-slate-900"><TrendingUp size={12} /></div>
           <div>
              <strong className="block text-amber-400">Bom para Elite/Setorial</strong>
              <span className="text-slate-400">Crescimento concentrado ou desigual. ({stats.counts['positive_elite']} mandatos)</span>
           </div>
        </div>
        <div className="flex items-start gap-3 p-2 rounded bg-slate-800 border border-slate-700">
           <div className="mt-1 p-1 bg-slate-500 rounded-full text-white"><Minus size={12} /></div>
           <div>
              <strong className="block text-slate-300">Neutro/Misto</strong>
              <span className="text-slate-400">Transição ou estagnação. ({stats.counts['neutral']} mandatos)</span>
           </div>
        </div>
        <div className="flex items-start gap-3 p-2 rounded bg-red-900/20 border border-red-800/50">
           <div className="mt-1 p-1 bg-red-500 rounded-full text-white"><TrendingDown size={12} /></div>
           <div>
              <strong className="block text-red-400">Ruim/Crise</strong>
              <span className="text-slate-400">Recessão, inflação alta ou crises. ({stats.counts['negative']} mandatos)</span>
           </div>
        </div>
      </div>
    </div>
  );
};

export default LegacyChart;