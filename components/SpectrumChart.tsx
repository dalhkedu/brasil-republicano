import React, { useMemo } from 'react';
import { President, PoliticalSpectrum } from '../types';

interface SpectrumChartProps {
  presidents: President[];
}

const SpectrumChart: React.FC<SpectrumChartProps> = ({ presidents }) => {
  const stats = useMemo(() => {
    const durationMap: Record<PoliticalSpectrum, number> = {
      'esquerda': 0,
      'centro-esquerda': 0,
      'centro': 0,
      'centro-direita': 0,
      'direita': 0
    };

    presidents.forEach(p => {
      let years = 0;
      const [startStr, endStr] = p.period.split('-');
      const start = parseInt(startStr);
      let end = parseInt(endStr);
      
      if (endStr.toLowerCase().includes('presente') || !endStr) {
        end = new Date().getFullYear();
      } else if (endStr.length < 4) { // handle cases like 1961-1961
        end = parseInt(startStr); 
      }
      
      // Minimum duration 1 year for visual purposes even if months
      years = Math.max(1, end - start);
      
      if (p.spectrum) {
        durationMap[p.spectrum] += years;
      }
    });

    const totalYears = Object.values(durationMap).reduce((a, b) => a + b, 0);
    
    // Grouping for simplified view
    const simplifiedGroups = {
      'Esquerda (Inclui Centro-Esq)': durationMap['esquerda'] + durationMap['centro-esquerda'],
      'Centro': durationMap['centro'],
      'Direita (Inclui Centro-Dir)': durationMap['direita'] + durationMap['centro-direita']
    };

    return { raw: durationMap, totalYears, simplifiedGroups };
  }, [presidents]);

  return (
    <div className="w-full max-w-4xl mx-auto mb-12 animate-fade-in bg-slate-900/50 p-6 rounded-xl border border-slate-800">
      <h3 className="text-center font-serif text-xl text-slate-200 mb-6">
        Tempo de Governança por Espectro Político
      </h3>
      
      {/* Visual Bar */}
      <div className="flex w-full h-8 rounded-full overflow-hidden mb-4 shadow-lg">
        {stats.simplifiedGroups['Esquerda (Inclui Centro-Esq)'] > 0 && (
          <div 
            className="h-full bg-red-600 transition-all duration-1000 flex items-center justify-center text-[10px] font-bold text-white/90 hover:bg-red-500"
            style={{ width: `${(stats.simplifiedGroups['Esquerda (Inclui Centro-Esq)'] / stats.totalYears) * 100}%` }}
            title="Esquerda e Centro-Esquerda"
          >
             {Math.round((stats.simplifiedGroups['Esquerda (Inclui Centro-Esq)'] / stats.totalYears) * 100)}%
          </div>
        )}
        {stats.simplifiedGroups['Centro'] > 0 && (
          <div 
            className="h-full bg-blue-500 transition-all duration-1000 flex items-center justify-center text-[10px] font-bold text-white/90 hover:bg-blue-400"
            style={{ width: `${(stats.simplifiedGroups['Centro'] / stats.totalYears) * 100}%` }}
            title="Centro"
          >
             {Math.round((stats.simplifiedGroups['Centro'] / stats.totalYears) * 100)}%
          </div>
        )}
        {stats.simplifiedGroups['Direita (Inclui Centro-Dir)'] > 0 && (
          <div 
            className="h-full bg-slate-600 transition-all duration-1000 flex items-center justify-center text-[10px] font-bold text-white/90 hover:bg-slate-500"
            style={{ width: `${(stats.simplifiedGroups['Direita (Inclui Centro-Dir)'] / stats.totalYears) * 100}%` }}
            title="Direita e Centro-Direita"
          >
            {Math.round((stats.simplifiedGroups['Direita (Inclui Centro-Dir)'] / stats.totalYears) * 100)}%
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-6 text-xs text-slate-400">
        <div className="flex items-center gap-2">
           <div className="w-3 h-3 rounded-full bg-red-600"></div>
           <span>Esquerda / Centro-Esquerda ({stats.simplifiedGroups['Esquerda (Inclui Centro-Esq)']} anos)</span>
        </div>
        <div className="flex items-center gap-2">
           <div className="w-3 h-3 rounded-full bg-blue-500"></div>
           <span>Centro ({stats.simplifiedGroups['Centro']} anos)</span>
        </div>
        <div className="flex items-center gap-2">
           <div className="w-3 h-3 rounded-full bg-slate-600"></div>
           <span>Direita / Centro-Direita ({stats.simplifiedGroups['Direita (Inclui Centro-Dir)']} anos)</span>
        </div>
      </div>
      
      <p className="text-[10px] text-center mt-4 text-slate-500 italic">
        *Estimativa aproximada baseada na duração dos mandatos e alinhamento histórico convencional. A República Velha e Ditadura são categorizadas como Direita/Conservador.
      </p>
    </div>
  );
};

export default SpectrumChart;