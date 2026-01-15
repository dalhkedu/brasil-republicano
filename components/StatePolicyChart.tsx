import React, { useMemo } from 'react';
import { President, StatePolicyType } from '../types';
import { Building2, Landmark, Scale } from 'lucide-react';

interface StatePolicyChartProps {
  presidents: President[];
}

const StatePolicyChart: React.FC<StatePolicyChartProps> = ({ presidents }) => {
  const stats = useMemo(() => {
    const counts: Record<StatePolicyType, number> = {
      'statist': 0,
      'privatist': 0,
      'neutral': 0
    };

    presidents.forEach(p => {
       if (p.stateIndustryStats) {
         counts[p.stateIndustryStats.type]++;
       } else {
         counts['neutral']++;
       }
    });

    const total = presidents.length;
    return { counts, total };
  }, [presidents]);

  return (
    <div className="w-full max-w-4xl mx-auto mb-12 animate-fade-in bg-slate-900/50 p-6 rounded-xl border border-slate-800">
      <h3 className="text-center font-serif text-xl text-slate-200 mb-6">
        Política Industrial do Estado: Criação vs. Privatização
      </h3>
      
      <div className="flex items-center justify-between mb-2 px-2 text-xs font-bold uppercase tracking-wider">
        <span className="text-blue-400 flex items-center gap-1"><Building2 size={14}/> Estatista (Construtor)</span>
        <span className="text-slate-500 flex items-center gap-1"><Scale size={14}/> Neutro</span>
        <span className="text-orange-400 flex items-center gap-1">Privatista (Liberal) <Landmark size={14}/></span>
      </div>

      <div className="flex w-full h-10 rounded-lg overflow-hidden mb-6 shadow-lg bg-slate-800 border border-slate-700">
        {stats.counts['statist'] > 0 && (
          <div 
            className="h-full bg-blue-600 transition-all duration-1000 flex flex-col items-center justify-center text-white hover:bg-blue-500 relative group"
            style={{ width: `${(stats.counts['statist'] / stats.total) * 100}%` }}
          >
             <span className="text-xs font-bold">{Math.round((stats.counts['statist'] / stats.total) * 100)}%</span>
          </div>
        )}
        {stats.counts['neutral'] > 0 && (
          <div 
            className="h-full bg-slate-600 transition-all duration-1000 flex flex-col items-center justify-center text-slate-300 hover:bg-slate-500 relative group"
            style={{ width: `${(stats.counts['neutral'] / stats.total) * 100}%` }}
          >
             <span className="text-xs font-bold">{Math.round((stats.counts['neutral'] / stats.total) * 100)}%</span>
          </div>
        )}
        {stats.counts['privatist'] > 0 && (
          <div 
            className="h-full bg-orange-600 transition-all duration-1000 flex flex-col items-center justify-center text-white hover:bg-orange-500 relative group"
            style={{ width: `${(stats.counts['privatist'] / stats.total) * 100}%` }}
          >
            <span className="text-xs font-bold">{Math.round((stats.counts['privatist'] / stats.total) * 100)}%</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-400">
        <div className="bg-blue-900/10 p-3 rounded border border-blue-900/30">
            <strong className="text-blue-400 block mb-1">Criação de Indústria/Soberania</strong>
            <p>Governos que criaram estatais estratégicas (Petrobras, Eletrobras, CSN) e expandiram a infraestrutura pública direta.</p>
        </div>
        <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
            <strong className="text-slate-300 block mb-1">Neutro / Estabilidade</strong>
            <p>Governos focados em manutenção da ordem ou sem política industrial definida (ex: República Velha).</p>
        </div>
        <div className="bg-orange-900/10 p-3 rounded border border-orange-900/30">
            <strong className="text-orange-400 block mb-1">Privatização / Entrega ao Mercado</strong>
            <p>Governos que venderam ativos públicos (Vale, Telebras, Eletrobras) transferindo controle para o setor privado.</p>
        </div>
      </div>
    </div>
  );
};

export default StatePolicyChart;