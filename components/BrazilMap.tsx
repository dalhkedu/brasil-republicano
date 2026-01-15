import React from 'react';
import { MapPin } from 'lucide-react';

interface BrazilMapProps {
  highlightState: string;
}

// Brazil Grid Cartogram Layout
// A simplified visual representation of Brazil states as a grid
const GRID_MAP = [
  [null, null, null, 'RR', 'AP', null, null, null],
  ['AC', 'AM', 'RO', 'PA', 'MA', 'PI', 'CE', 'RN'],
  [null, 'MT', 'TO', 'DF', 'GO', 'BA', 'PB', 'PE'],
  [null, 'MS', null, 'MG', 'ES', 'AL', 'SE', null],
  [null, null, null, 'SP', 'RJ', null, null, null],
  [null, null, null, 'PR', null, null, null, null],
  [null, null, null, 'SC', null, null, null, null],
  [null, null, null, 'RS', null, null, null, null],
];

const BrazilMap: React.FC<BrazilMapProps> = ({ highlightState }) => {
  return (
    <div className="flex flex-col items-center bg-slate-900/50 p-4 rounded-xl border border-slate-700/50 shadow-inner">
      <div className="flex items-center gap-2 mb-4 text-xs font-semibold text-slate-400 uppercase tracking-widest">
        <MapPin size={12} className="text-yellow-500" />
        <span>Base Política: <span className="text-yellow-400">{highlightState === 'DF' ? 'Brasília' : highlightState}</span></span>
      </div>

      <div className="grid grid-cols-8 gap-1.5 w-full max-w-[200px]">
        {GRID_MAP.map((row, rowIndex) => (
          <React.Fragment key={rowIndex}>
            {row.map((state, colIndex) => {
              if (!state) return <div key={`${rowIndex}-${colIndex}`} className="w-full aspect-square" />;

              const isHighlighted = state === highlightState;
              const isRegion = (
                 (highlightState === 'SP' && state === 'MG') || 
                 (highlightState === 'MG' && state === 'SP')
              ); // Highlight Café com Leite partner faintly? Optional.

              return (
                <div
                  key={state}
                  className={`
                    group relative w-full aspect-square rounded-sm flex items-center justify-center text-[8px] font-bold cursor-help transition-all duration-300
                    ${isHighlighted 
                      ? 'bg-yellow-500 text-slate-900 scale-125 z-10 shadow-[0_0_10px_rgba(234,179,8,0.5)]' 
                      : 'bg-slate-700/50 text-slate-500 hover:bg-slate-600 hover:text-slate-300'
                    }
                  `}
                >
                  {state}
                  
                  {/* Tooltip */}
                  {isHighlighted && (
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-yellow-500 text-xs px-2 py-1 rounded border border-yellow-500/20 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                      {state === 'DF' ? 'Distrito Federal' : `Estado: ${state}`}
                    </div>
                  )}
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>
      
      <p className="mt-4 text-[10px] text-slate-500 text-center max-w-[180px]">
        {highlightState === 'DF' 
          ? 'Centro de poder estabelecido em Brasília.' 
          : `Liderança originária ou baseada politicamente no estado de ${highlightState}.`}
      </p>
    </div>
  );
};

export default BrazilMap;