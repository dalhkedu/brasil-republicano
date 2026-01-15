import React, { useState, useEffect, useRef } from 'react';
import { President, FeatCategory, PoliticalSpectrum, GoalStatus, EconomicLegacyType, WealthConcentrationStance, StatePolicyType } from '../types';
import BrazilMap from './BrazilMap';
import { ChevronDown, ChevronUp, TrendingUp, TrendingDown, Globe, Award, AlertTriangle, User, Radio, Users, Coins, ArrowUpCircle, ArrowDownCircle, RefreshCw, CalendarRange, Vote, UserCheck, Info, Siren, ThumbsUp, Target, CheckCircle2, XCircle, HelpCircle, ArrowUpRight, Minus, Scale, Wallet, ArrowRightLeft, Building2, Landmark, Factory, Tag, CircleDollarSign } from 'lucide-react';

interface PresidentCardProps {
  data: President;
  index: number;
  isCurrent: boolean;
  showConnector: boolean;
  id: string;
}

const PresidentCard: React.FC<PresidentCardProps> = React.memo(({ data, index, isCurrent, showConnector, id }) => {
  const [isExpanded, setIsExpanded] = useState(isCurrent);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const isEven = index % 2 === 0;

  // Observer para animação de entrada ao scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const getCategoryConfig = (category: FeatCategory) => {
    switch (category) {
      case 'population': return { icon: Users, color: 'text-blue-400', bg: 'bg-blue-400/10', border: 'border-blue-400/20', label: 'Popular' };
      case 'elite': return { icon: Coins, color: 'text-amber-400', bg: 'bg-amber-400/10', border: 'border-amber-400/20', label: 'Elite/Capital' };
      case 'progress': return { icon: ArrowUpCircle, color: 'text-emerald-400', bg: 'bg-emerald-400/10', border: 'border-emerald-400/20', label: 'Progresso' };
      case 'retrograde': return { icon: ArrowDownCircle, color: 'text-red-400', bg: 'bg-red-400/10', border: 'border-red-400/20', label: 'Retrocesso' };
      default: return { icon: Award, color: 'text-slate-400', bg: 'bg-slate-400/10', border: 'border-slate-400/20', label: 'Geral' };
    }
  };

  const getSpectrumColor = (spectrum: PoliticalSpectrum) => {
    switch (spectrum) {
      case 'esquerda':
      case 'centro-esquerda': return 'bg-red-900/40 text-red-300 border-red-800/50';
      case 'centro': return 'bg-blue-900/40 text-blue-300 border-blue-800/50';
      case 'direita':
      case 'centro-direita': return 'bg-slate-700/60 text-slate-300 border-slate-600/50';
      default: return 'bg-slate-800 text-slate-400';
    }
  };
  
  const getGoalIcon = (status: GoalStatus) => {
     switch(status) {
        case 'success': return <CheckCircle2 size={14} className="text-emerald-400" />;
        case 'partial': return <HelpCircle size={14} className="text-yellow-400" />;
        case 'failure': return <XCircle size={14} className="text-red-400" />;
     }
  };

  const getEconomicLegacyConfig = (type?: EconomicLegacyType) => {
    switch (type) {
      case 'positive_pop': return { icon: TrendingUp, color: 'text-emerald-400', titleColor: 'text-emerald-300', bg: 'bg-emerald-950/20', border: 'border-emerald-500/20', label: 'Foco na População' };
      case 'positive_elite': return { icon: ArrowUpRight, color: 'text-amber-400', titleColor: 'text-amber-300', bg: 'bg-amber-950/20', border: 'border-amber-500/20', label: 'Foco na Elite' };
      case 'negative': return { icon: TrendingDown, color: 'text-red-400', titleColor: 'text-red-300', bg: 'bg-red-950/20', border: 'border-red-500/20', label: 'Herança de Crise' };
      default: return { icon: Minus, color: 'text-slate-400', titleColor: 'text-slate-300', bg: 'bg-slate-800', border: 'border-slate-700', label: 'Neutro/Misto' };
    }
  };

  const getWealthStanceConfig = (stance: WealthConcentrationStance) => {
    switch (stance) {
      case 'concentrating': return { icon: ArrowUpRight, text: 'Concentrador', color: 'text-red-400' };
      case 'distributing': return { icon: ArrowRightLeft, text: 'Distributivo', color: 'text-emerald-400' };
      default: return { icon: Minus, text: 'Neutro', color: 'text-slate-400' };
    }
  };

  const getStatePolicyConfig = (type: StatePolicyType) => {
    switch (type) {
      case 'statist': return { icon: Factory, text: 'Estatista', color: 'text-blue-400', bg: 'bg-blue-900/20', border: 'border-blue-700/50' };
      case 'privatist': return { icon: Tag, text: 'Privatista', color: 'text-orange-400', bg: 'bg-orange-900/20', border: 'border-orange-700/50' };
      default: return { icon: Scale, text: 'Misto', color: 'text-slate-400', bg: 'bg-slate-800', border: 'border-slate-700' };
    }
  };

  const renderFeatList = (feats: { description: string; category: FeatCategory }[], title: string, titleIcon: React.ReactNode, titleColor: string) => (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-700">
      <h4 className={`flex items-center text-sm font-semibold ${titleColor} mb-3`}>
        {titleIcon} <span className="ml-2 uppercase tracking-tighter">{title}</span>
      </h4>
      <ul className="space-y-3 ml-1">
        {feats.map((feat, i) => {
          const config = getCategoryConfig(feat.category);
          const Icon = config.icon;
          return (
            <li key={i} className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed group/item">
              <div className={`mt-0.5 shrink-0 p-1.5 rounded-lg ${config.bg} ${config.border} border ${config.color} transition-transform group-hover/item:scale-110`} title={config.label}>
                 <Icon size={14} />
              </div>
              <span className="group-hover/item:text-slate-100 transition-colors">{feat.description}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
  
  const economicLegacyConfig = getEconomicLegacyConfig(data.economicLegacyType);
  const statePolicyConfig = data.stateIndustryStats ? getStatePolicyConfig(data.stateIndustryStats.type) : null;
  
  return (
    <div 
      id={id}
      ref={cardRef}
      className={`
        president-section relative flex items-start justify-center w-full mb-16 md:mb-24 px-4
        transition-all duration-1000
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
        ${isEven ? 'flex-row' : 'flex-row-reverse'}
      `}
    >
      
      {/* Central Axis with dynamic glow */}
      <div className="absolute left-1/2 transform -translate-x-1/2 h-full flex flex-col items-center">
        <div className="relative z-20 flex items-center justify-center">
            {isCurrent && (
                <span className="absolute inline-flex h-8 w-8 rounded-full bg-emerald-500 opacity-20 animate-ping"></span>
            )}
            
            <div 
              className={`
                relative w-5 h-5 rounded-full border-4 border-slate-950 transition-all duration-500 z-10
                ${isCurrent ? 'bg-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.8)]' : 
                  data.isDictatorship ? 'bg-red-800 shadow-[0_0_15px_rgba(153,27,27,0.5)]' : 
                  isExpanded ? 'bg-yellow-500 scale-125' : 'bg-slate-700'}
              `}
            ></div>

            {/* Connecting Arm (Large screens only) */}
            <div className={`
              hidden md:block absolute h-0.5 bg-gradient-to-r transition-all duration-500
              ${isEven ? 'left-5 origin-left' : 'right-5 origin-right'}
              ${isExpanded ? 'w-8 opacity-100' : 'w-0 opacity-0'}
              ${isCurrent ? 'from-emerald-500/50 to-transparent' : 'from-yellow-500/50 to-transparent'}
            `}></div>
        </div>

        {/* Dynamic Vertical Line */}
        {showConnector && (
          <div className="w-1 h-full bg-gradient-to-b from-slate-700 via-slate-800 to-slate-700/20 -mt-1 opacity-40"></div>
        )}
      </div>

      {/* Spacer */}
      <div className="hidden md:block w-1/2"></div>

      {/* Content Card with Slide Animation */}
      <div className={`
        w-full md:w-1/2 flex transition-all duration-700 ease-out
        ${isEven ? 'justify-start md:pl-12' : 'justify-end md:pr-12'}
        ${isVisible ? 'translate-x-0 opacity-100' : (isEven ? '-translate-x-20' : 'translate-x-20') + ' opacity-0'}
      `}>
        <div 
          className={`
            w-full max-w-2xl bg-slate-900/60 backdrop-blur-xl rounded-2xl border transition-all duration-500
            ${isExpanded ? 'scale-[1.02] shadow-2xl ring-1 ring-white/10' : 'hover:scale-[1.01] shadow-lg'}
            ${isCurrent ? 'border-emerald-500/30' : data.isDictatorship ? 'border-red-900/40' : 'border-slate-800 hover:border-slate-700'}
          `}
        >
          {/* Main Interactive Header */}
          <div 
            className="p-6 cursor-pointer group relative"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <div className="flex flex-wrap items-center gap-3 mb-4">
                {isCurrent && (
                  <span className="flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-black tracking-widest text-emerald-100 bg-emerald-600/20 border border-emerald-500/30 rounded-full">
                    <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></div>
                    PRESIDENTE ATUAL
                  </span>
                )}
                {data.isDictatorship && (
                  <span className="flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-black tracking-widest text-red-200 bg-red-950/40 border border-red-700/30 rounded-full">
                    <Siren size={12} />
                    REGIME AUTORITÁRIO
                  </span>
                )}
                <span className={`text-[10px] font-bold tracking-widest px-2.5 py-1 rounded-full border ${getSpectrumColor(data.spectrum)}`}>
                  {data.spectrum.toUpperCase()}
                </span>
                <span className="text-[10px] font-bold tracking-widest text-yellow-500/80 bg-yellow-500/5 px-2.5 py-1 rounded-full border border-yellow-500/20">
                  {data.period}
                </span>
            </div>

            <div className="flex justify-between items-end">
              <div>
                <h3 className={`text-2xl md:text-3xl font-serif font-bold transition-all ${isExpanded ? 'text-slate-50' : 'text-slate-200'} group-hover:text-white`}>
                  {data.name}
                </h3>
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mt-2">
                   <div className="bg-slate-800/50 px-2 py-0.5 rounded border border-slate-700/50 text-slate-300 font-medium">
                      {data.party}
                   </div>
                   <span className="flex items-center gap-1.5"><User size={12} /> {data.ascension}</span>
                </div>
              </div>
              
              <div className={`
                p-2 rounded-xl transition-all duration-300 
                ${isExpanded ? 'bg-white/10 rotate-180 text-white' : 'bg-white/5 text-slate-400 group-hover:text-slate-200'}
              `}>
                <ChevronDown size={24} />
              </div>
            </div>
          </div>

          {/* Reveal Content */}
          <div 
            className={`
              grid transition-all duration-500 ease-[cubic-bezier(0.4, 0, 0.2, 1)]
              ${isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}
            `}
          >
            <div className="overflow-hidden">
              <div className="p-6 pt-0 border-t border-white/5 space-y-8">
                
                {/* Metrics Bar */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4">
                   <div className="space-y-1">
                      <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Popularidade</span>
                      <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                         <div className={`h-full rounded-full transition-all duration-1000 delay-300 ${data.popularity && data.popularity > 50 ? 'bg-emerald-500' : 'bg-amber-500'}`} style={{ width: isExpanded ? `${data.popularity}%` : '0%' }}></div>
                      </div>
                   </div>
                   <div className="space-y-1">
                      <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Inflação</span>
                      <span className="block text-sm font-mono text-slate-300">{data.inflationStats}</span>
                   </div>
                   <div className="space-y-1 relative group/gini">
                      <div className="flex items-center gap-1 cursor-help">
                        <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Gini</span>
                        <Info size={10} className="text-slate-600" />
                      </div>
                      <span className="block text-sm font-mono text-slate-300">{data.wealthStats?.giniIndex || 'N/A'}</span>
                      {/* Gini Tooltip */}
                      <div className="absolute left-0 bottom-full mb-2 w-48 bg-slate-950 border border-slate-800 p-2 rounded-lg shadow-2xl text-[10px] text-slate-400 z-50 hidden group-hover/gini:block animate-fade-in pointer-events-none">
                        O Coeficiente de Gini mede a desigualdade: 0 é igualdade total e 1 é desigualdade máxima. Valores acima de 0.5 indicam alta concentração de renda.
                      </div>
                   </div>
                   <div className="space-y-1">
                      <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Estado</span>
                      <span className={`block text-sm font-bold ${statePolicyConfig?.color}`}>{statePolicyConfig?.text}</span>
                   </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                  {/* Left Column: Feats */}
                  <div className="flex-1 space-y-8">
                    {data.governmentGoals && data.governmentGoals.length > 0 && (
                      <div>
                         <h4 className="flex items-center text-xs font-black text-indigo-400 mb-4 uppercase tracking-[0.2em]">
                            <Target size={14} className="mr-2" /> Plano de Governo
                         </h4>
                         <div className="grid gap-3">
                            {data.governmentGoals.map((goal, i) => (
                               <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/40 border border-white/5 hover:border-white/10 transition-colors">
                                  {getGoalIcon(goal.status)}
                                  <span className="text-sm font-medium text-slate-200">{goal.title}</span>
                               </div>
                            ))}
                         </div>
                      </div>
                    )}

                    {renderFeatList(data.positiveFeats, "Marcos Históricos", <Award size={16} />, "text-emerald-400")}
                    {renderFeatList(data.negativeFeats, "Contradições e Crises", <AlertTriangle size={16} />, "text-red-400")}
                  </div>

                  {/* Right Column: Cards & Map */}
                  <div className="w-full lg:w-60 space-y-6">
                    <BrazilMap highlightState={data.originState} />
                    
                    {/* Election Widget */}
                    {data.electionData && (
                      <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-3">
                        <h5 className="flex items-center gap-2 text-[10px] font-black text-yellow-500 uppercase tracking-widest">
                          <Vote size={14} /> Dados Eleitorais
                        </h5>
                        <div className="text-xs text-slate-300">
                          <p className="opacity-60 mb-1">Doador Principal:</p>
                          <p className="font-bold text-emerald-400 bg-emerald-400/5 p-2 rounded-lg border border-emerald-400/10">
                            {data.electionData.biggestDonor || 'Não registrado'}
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="p-4 rounded-2xl bg-blue-500/5 border border-blue-500/10">
                      <h5 className="flex items-center gap-2 text-[10px] font-black text-blue-400 uppercase tracking-widest mb-2">
                        <Globe size={14} /> Cenário Mundial
                      </h5>
                      <p className="text-[11px] text-slate-400 italic leading-relaxed">
                        "{data.globalContext}"
                      </p>
                    </div>
                  </div>
                </div>

                {/* Legacy Footer */}
                <div className={`p-5 rounded-2xl border ${economicLegacyConfig.bg} ${economicLegacyConfig.border} transition-all duration-700`}>
                   <div className="flex flex-col md:flex-row gap-6">
                      <div className="flex-1">
                        <div className={`flex items-center gap-2 mb-2 text-xs font-black uppercase tracking-widest ${economicLegacyConfig.color}`}>
                          <TrendingUp size={16} /> Impacto Econômico
                        </div>
                        <p className="text-sm text-slate-200 leading-relaxed font-light">
                          {data.economicLegacy}
                        </p>
                      </div>
                      
                      {data.stateIndustryStats && (
                        <div className="flex-1 md:border-l border-white/10 md:pl-6">
                           <div className={`flex items-center gap-2 mb-2 text-xs font-black uppercase tracking-widest ${statePolicyConfig?.color}`}>
                              <Building2 size={16} /> Política de Estado
                           </div>
                           <p className="text-xs text-slate-400 leading-relaxed">
                              {data.stateIndustryStats.description}
                           </p>
                        </div>
                      )}
                   </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

export default PresidentCard;