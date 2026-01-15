import React, { useEffect, useState, useRef, useMemo } from 'react';
import { TimelineData, FetchStatus } from './types';
import { fetchPresidentsData } from './services/geminiService';
import PresidentCard from './components/PresidentCard';
import LoadingScreen from './components/LoadingScreen';
import SpectrumChart from './components/SpectrumChart';
import LegacyChart from './components/LegacyChart';
import StatePolicyChart from './components/StatePolicyChart';
import { ScrollText, RefreshCw, Info, Loader2, Circle, Database, Search, X } from 'lucide-react';

const INITIAL_BATCH_SIZE = 5;
const BATCH_SIZE = 5;

const App: React.FC = () => {
  const [data, setData] = useState<TimelineData | null>(null);
  const [status, setStatus] = useState<FetchStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  
  // Search State
  const [searchQuery, setSearchQuery] = useState('');

  // Virtualization / Progressive Loading State
  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH_SIZE);
  const observerTarget = useRef<HTMLDivElement>(null);

  // Navigation / Scroll Spy State
  const [activePresidentId, setActivePresidentId] = useState<string>('');

  const loadData = async () => {
    setStatus('loading');
    setError(null);
    setVisibleCount(INITIAL_BATCH_SIZE); // Reset visible count on reload
    try {
      const result = await fetchPresidentsData();
      setData(result);
      setStatus('success');
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Falha ao carregar dados históricos.");
      setStatus('error');
    }
  };

  // 1. Load Data
  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Filter Logic
  const filteredPresidents = useMemo(() => {
    if (!data) return [];
    if (!searchQuery.trim()) return data.presidents;

    const lowerQuery = searchQuery.toLowerCase();
    return data.presidents.filter(p => 
      p.name.toLowerCase().includes(lowerQuery) ||
      p.party.toLowerCase().includes(lowerQuery) ||
      p.period.toLowerCase().includes(lowerQuery)
    );
  }, [data, searchQuery]);

  // Reset pagination when search changes
  useEffect(() => {
    setVisibleCount(INITIAL_BATCH_SIZE);
  }, [searchQuery]);

  // 2. Infinite Scroll Observer
  useEffect(() => {
    const currentTarget = observerTarget.current;
    
    const infiniteScrollObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && status === 'success') {
          setVisibleCount((prev) => {
             // Only increment if we haven't shown everything in the filtered list yet
             if (prev < filteredPresidents.length) {
                return Math.min(prev + BATCH_SIZE, filteredPresidents.length);
             }
             return prev;
          });
        }
      },
      { threshold: 0.1, rootMargin: '200px' } 
    );

    if (currentTarget) {
      infiniteScrollObserver.observe(currentTarget);
    }

    return () => {
      if (currentTarget) infiniteScrollObserver.unobserve(currentTarget);
    };
  }, [filteredPresidents.length, status]);

  // 3. Active Section Spy Observer
  useEffect(() => {
    // Only set up observer if we have content
    if (status !== 'success' || !data) return;

    const sections = document.querySelectorAll('.president-section');
    
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActivePresidentId(entry.target.id);
          }
        });
      },
      { 
        // Trigger when the element is in the middle 20% of the screen
        rootMargin: '-45% 0px -45% 0px' 
      }
    );

    sections.forEach((section) => spyObserver.observe(section));

    return () => {
      sections.forEach((section) => spyObserver.unobserve(section));
    };
  }, [visibleCount, data, status]);

  // Helper to scroll to a specific president
  const scrollToPresident = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setActivePresidentId(id);
    }
  };

  // Determine the subset of presidents to display based on filtering AND pagination
  const displayedPresidents = filteredPresidents.slice(0, visibleCount);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-yellow-500/30">
      
      {/* Header */}
      <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-lg border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-br from-yellow-600 to-yellow-800 p-2 rounded-lg shadow-lg">
              <ScrollText className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-serif font-bold text-slate-100 tracking-tight">
                Brasil Republicano
              </h1>
              <p className="text-xs text-slate-400 hidden sm:block">
                Base de dados histórica interativa
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-500 bg-emerald-900/20 border border-emerald-900/50 px-3 py-1.5 rounded-full">
               <Database size={12} />
               <span>Dados Verificados</span>
            </div>
          </div>
        </div>
      </header>

      {/* Side Navigation (Desktop Only) */}
      {status === 'success' && displayedPresidents.length > 0 && (
        <nav className="fixed right-8 top-1/2 transform -translate-y-1/2 z-40 hidden xl:flex flex-col items-end gap-2 max-h-[80vh] overflow-y-auto pr-2 custom-scrollbar">
          {displayedPresidents.map((president, index) => {
            const id = `president-${index}`;
            const isActive = activePresidentId === id;
            
            return (
              <button
                key={`nav-${id}`}
                onClick={() => scrollToPresident(id)}
                className={`group flex items-center space-x-3 transition-all duration-300 ${isActive ? 'opacity-100' : 'opacity-40 hover:opacity-80'}`}
              >
                <span className={`text-xs font-medium whitespace-nowrap transition-all duration-300 ${isActive ? 'text-yellow-500 translate-x-0' : 'text-slate-400 translate-x-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0'}`}>
                  {president.name.split(' ').slice(0, 2).join(' ')}
                </span>
                <div className={`relative flex items-center justify-center transition-all duration-300 ${isActive ? 'w-4 h-4' : 'w-2 h-2'}`}>
                  <Circle 
                    className={`transition-all duration-300 ${isActive ? 'w-3 h-3 text-yellow-500 fill-yellow-500' : 'w-2 h-2 text-slate-500 fill-slate-500 group-hover:text-yellow-200'}`} 
                    strokeWidth={isActive ? 2 : 0}
                  />
                  {isActive && (
                    <span className="absolute w-4 h-4 border border-yellow-500/50 rounded-full animate-ping"></span>
                  )}
                </div>
              </button>
            );
          })}
        </nav>
      )}

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 py-12 md:py-16">
        
        {status === 'loading' && <LoadingScreen />}

        {status === 'error' && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="bg-red-500/10 p-4 rounded-full mb-4">
              <Info className="w-8 h-8 text-red-500" />
            </div>
            <h3 className="text-xl font-bold text-slate-100 mb-2">Erro ao carregar história</h3>
            <p className="text-slate-400 max-w-md mb-6">{error}</p>
            <button 
              onClick={loadData}
              className="px-6 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg font-medium transition-colors shadow-lg hover:shadow-yellow-600/20"
            >
              Tentar Novamente
            </button>
          </div>
        )}

        {status === 'success' && data && (
          <div className="relative">
             {/* Introduction */}
             <div className="text-center mb-10 max-w-2xl mx-auto">
               <h2 className="text-3xl md:text-4xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-500 to-yellow-200 mb-6">
                 Galeria dos Presidentes
               </h2>
               <p className="text-slate-400 leading-relaxed mb-8">
                 Explore a trajetória política do Brasil desde 1889. 
                 Contextualização global e legado econômico.
               </p>
               
               {/* Search Bar */}
               <div className="relative max-w-md mx-auto group mb-8">
                 <div className="absolute inset-0 bg-yellow-500/10 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                 <div className="relative flex items-center bg-slate-800/80 backdrop-blur border border-slate-700 rounded-full px-4 py-3 shadow-xl focus-within:border-yellow-500/50 focus-within:ring-2 focus-within:ring-yellow-500/20 transition-all">
                   <Search className="w-5 h-5 text-slate-400 mr-3" />
                   <input 
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Busque por nome, partido ou ano..."
                    className="w-full bg-transparent border-none outline-none text-slate-200 placeholder-slate-500 text-sm"
                   />
                   {searchQuery && (
                     <button onClick={() => setSearchQuery('')} className="p-1 text-slate-500 hover:text-slate-300 transition-colors">
                       <X className="w-4 h-4" />
                     </button>
                   )}
                 </div>
               </div>
             </div>

            {/* Charts (Only show if not searching to maintain context) */}
            {!searchQuery && (
              <div className="grid grid-cols-1 gap-6 mb-12">
                 <SpectrumChart presidents={data.presidents} />
                 <LegacyChart presidents={data.presidents} />
                 <StatePolicyChart presidents={data.presidents} />
              </div>
            )}

            {/* No Results Found */}
            {filteredPresidents.length === 0 && (
              <div className="text-center py-20 animate-fade-in">
                <div className="inline-block p-4 bg-slate-800/50 rounded-full mb-4">
                  <Search className="w-8 h-8 text-slate-600" />
                </div>
                <h3 className="text-xl font-serif text-slate-400">Nenhum presidente encontrado</h3>
                <p className="text-slate-500 text-sm mt-2">Tente buscar por outro nome ou período.</p>
                <button 
                  onClick={() => setSearchQuery('')}
                  className="mt-6 text-yellow-500 hover:text-yellow-400 text-sm font-medium underline underline-offset-4"
                >
                  Limpar busca
                </button>
              </div>
            )}

            {/* Timeline Container */}
            {filteredPresidents.length > 0 && (
              <div className="relative">
                {/* Vertical line background for large screens */}
                <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-slate-800 transform -translate-x-1/2"></div>

                {displayedPresidents.map((president, index) => {
                  const isTotalLast = index === filteredPresidents.length - 1;
                  const showConnector = index < filteredPresidents.length - 1;
                  const id = `president-${index}`;

                  return (
                    <PresidentCard 
                      key={`${president.name}-${index}`}
                      id={id}
                      data={president} 
                      index={index}
                      isCurrent={isTotalLast && !searchQuery} // Only highlight "current" if not searching or at end of full list
                      showConnector={showConnector}
                    />
                  );
                })}
                
                {/* Sentinel for IntersectionObserver to trigger loading more */}
                <div ref={observerTarget} className="h-20 w-full flex justify-center items-center py-4">
                  {visibleCount < filteredPresidents.length && (
                      <div className="flex flex-col items-center gap-2 opacity-50">
                          <Loader2 className="animate-spin w-6 h-6 text-yellow-500" />
                          <span className="text-xs text-slate-500 uppercase tracking-widest">Carregando mais...</span>
                      </div>
                  )}
                </div>
              </div>
            )}

            {/* Footer - Only show when everything is loaded */}
            {visibleCount >= filteredPresidents.length && filteredPresidents.length > 0 && (
                <div className="mt-20 pt-10 border-t border-slate-800 text-center text-slate-500 text-sm animate-fade-in">
                  <p>Conteúdo histórico educacional.</p>
                  <p className="mt-2 opacity-60">Historiografia baseada em registros públicos e enciclopédicos.</p>
                </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default App;