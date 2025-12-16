import React, { useState } from 'react';
import { AnalysisResult, GroundingSource } from '../types';
import { 
  TrendingUp, Clock, Calendar, AlertTriangle, Zap, ShieldAlert, 
  Users, ExternalLink, Palette, Layout, Sparkles, Hash, Target, Mic2, 
  Swords, Lightbulb, Copy, ScanLine, Activity, FileText, ChevronDown, 
  CheckCircle2, Box, Layers, BarChart3, Fingerprint, Grip, ArrowRight, Video, Image, Instagram
} from 'lucide-react';

interface Props {
  data: AnalysisResult;
  sources: GroundingSource[];
}

const AnalysisView: React.FC<Props> = ({ data, sources }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'strategy' | 'content'>('overview');
  
  const copyHashtags = () => {
    const tags = data.recommendedHashtags.join(' ');
    navigator.clipboard.writeText(tags);
  };

  // Modern Card Component with Responsive Padding
  const Card = ({ children, className = "", title, icon: Icon, accentColor = "indigo" }: any) => (
    <div className={`relative group h-full rounded-[2rem] p-[1px] bg-gradient-to-br from-white/10 via-white/5 to-transparent transition-all duration-500 hover:shadow-2xl hover:shadow-${accentColor}-500/10 ${className}`}>
      <div className="absolute inset-0 bg-[#0f172a] rounded-[2rem] m-[1px] z-0"></div>
      <div className="relative z-10 h-full w-full bg-slate-950/50 backdrop-blur-xl rounded-[2rem] p-5 md:p-8 overflow-hidden flex flex-col">
         {/* Subtle Noise Texture */}
         <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
         
         {(title || Icon) && (
           <div className="flex items-center gap-3 mb-6">
              {Icon && (
                <div className={`p-2.5 rounded-xl bg-${accentColor}-500/10 text-${accentColor}-400 border border-${accentColor}-500/10`}>
                  <Icon size={20} strokeWidth={2.5} />
                </div>
              )}
              {title && <h3 className="text-xl font-bold text-slate-100 tracking-tight">{title}</h3>}
           </div>
         )}
         
         <div className="flex-1">{children}</div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 md:space-y-8 animate-fade-in-up pb-10 font-cairo">
      
      {/* 1. Header & Quick Stats (Glass Morphism) */}
      <div className="relative rounded-[2.5rem] md:rounded-[3rem] bg-[#0f172a] border border-white/5 overflow-hidden shadow-2xl">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-indigo-600/20 rounded-full blur-[80px] md:blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-purple-600/10 rounded-full blur-[80px] md:blur-[120px] translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>
        
        <div className="relative z-10 p-6 md:p-12">
            <div className="flex flex-col lg:flex-row justify-between items-start gap-8">
                <div className="space-y-6 max-w-2xl w-full">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] md:text-xs font-mono text-indigo-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
                        ANALYSIS_COMPLETED_SUCCESSFULLY
                    </div>
                    <div>
                        <h1 className="text-3xl md:text-6xl font-black text-white leading-tight mb-4 tracking-tight">
                           {data.pageName}
                        </h1>
                        <p className="text-base md:text-lg text-slate-400 leading-relaxed font-light border-r-2 border-indigo-500 pr-4">
                            {data.summary}
                        </p>
                    </div>
                    
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                         <span className="px-3 py-1.5 md:px-4 md:py-2 rounded-xl bg-indigo-500/10 text-indigo-300 text-xs md:text-sm font-bold border border-indigo-500/20">
                            {data.niche}
                         </span>
                         <span className="px-3 py-1.5 md:px-4 md:py-2 rounded-xl bg-purple-500/10 text-purple-300 text-xs md:text-sm font-bold border border-purple-500/20">
                            {data.profileStats.followers} متابع
                         </span>
                         <span className="px-3 py-1.5 md:px-4 md:py-2 rounded-xl bg-pink-500/10 text-pink-300 text-xs md:text-sm font-bold border border-pink-500/20">
                            {data.profileStats.postsCount} منشور
                         </span>
                    </div>
                </div>

                {/* Identity Card Mini */}
                <div className="w-full lg:w-auto bg-white/5 backdrop-blur-md rounded-3xl p-6 border border-white/10 min-w-[300px]">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Brand Identity</h4>
                    <div className="space-y-4">
                        <div className="flex items-start gap-3">
                            <Mic2 size={18} className="text-indigo-400 mt-1 shrink-0" />
                            <div>
                                <span className="block text-xs text-slate-400 mb-0.5">نبرة الصوت</span>
                                <span className="text-sm font-bold text-white">{data.brandVoice}</span>
                            </div>
                        </div>
                        <div className="w-full h-[1px] bg-white/5"></div>
                        <div className="flex items-start gap-3">
                            <Palette size={18} className="text-pink-400 mt-1 shrink-0" />
                            <div>
                                <span className="block text-xs text-slate-400 mb-0.5">النمط البصري</span>
                                <span className="text-sm font-bold text-white">{data.visualStyle}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* 2. Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
        
        {/* Audience Analysis - Large Card (8 cols) */}
        <div className="lg:col-span-8">
            <Card title="تحليل الجمهور العميق" icon={Target} accentColor="emerald">
                <div className="mb-6">
                    <h4 className="text-xl md:text-2xl font-bold text-white mb-2">{data.audience.type}</h4>
                    <p className="text-slate-400 text-xs md:text-sm">الشريحة الأساسية المستهدفة</p>
                </div>
                
                <div className="grid md:grid-cols-2 gap-8">
                    <div>
                        <h5 className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                             الاهتمامات <div className="h-px flex-1 bg-emerald-500/20"></div>
                        </h5>
                        <div className="flex flex-wrap gap-2">
                            {data.audience.interests.map((int, i) => (
                                <span key={i} className="px-3 py-1.5 rounded-lg bg-emerald-500/5 text-emerald-300 text-[10px] md:text-xs font-bold border border-emerald-500/10">
                                    {int}
                                </span>
                            ))}
                        </div>
                    </div>
                    
                    <div>
                        <h5 className="text-xs font-bold text-rose-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                             نقاط الألم <div className="h-px flex-1 bg-rose-500/20"></div>
                        </h5>
                        <div className="space-y-2">
                            {data.audience.painPoints.map((pt, i) => (
                                <div key={i} className="flex items-center gap-2 text-xs md:text-sm text-slate-300">
                                    <div className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0"></div>
                                    {pt}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </Card>
        </div>

        {/* Competitors - Side Card (4 cols) */}
        <div className="lg:col-span-4">
            <Card title="المنافسون" icon={Swords} accentColor="orange">
                <div className="space-y-3 h-full overflow-y-auto max-h-[300px] pr-2 custom-scrollbar">
                    {data.competitors.map((comp, i) => (
                        <div 
                            key={i} 
                            className="group/comp p-4 rounded-2xl bg-white/5 border border-white/5 transition-all duration-300 hover:bg-white/10 hover:border-orange-500/30 hover:-translate-y-1 hover:shadow-lg cursor-default"
                        >
                            <div className="flex items-center justify-between mb-2">
                                <span className="font-bold text-white text-sm">{comp.name}</span>
                                <ArrowRight size={14} className="text-orange-400 -rotate-45 group-hover/comp:rotate-0 transition-transform duration-300" />
                            </div>
                            <p className="text-xs text-slate-400 leading-relaxed group-hover/comp:text-slate-300 transition-colors">
                                {comp.keyTakeaway}
                            </p>
                        </div>
                    ))}
                </div>
            </Card>
        </div>

        {/* SWOT Analysis - 2x2 Grid inside the main grid (12 cols) */}
        <div className="lg:col-span-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { title: "نقاط القوة", icon: Zap, items: data.swot.strengths, color: "emerald", bg: "bg-emerald-500/10" },
                    { title: "نقاط الضعف", icon: AlertTriangle, items: data.swot.weaknesses, color: "amber", bg: "bg-amber-500/10" },
                    { title: "الفرص", icon: TrendingUp, items: data.swot.opportunities, color: "blue", bg: "bg-blue-500/10" },
                    { title: "التهديدات", icon: ShieldAlert, items: data.swot.threats, color: "rose", bg: "bg-rose-500/10" }
                ].map((item, i) => (
                    <div key={i} className={`p-6 rounded-3xl border border-white/5 hover:border-${item.color}-500/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group overflow-hidden relative`}>
                        <div className={`absolute inset-0 ${item.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                        
                        <div className="relative z-10">
                            <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center text-${item.color}-400 mb-4 shadow-lg`}>
                                <item.icon size={20} />
                            </div>
                            <h4 className="text-lg font-bold text-white mb-4">{item.title}</h4>
                            <ul className="space-y-2">
                                {item.items.slice(0, 3).map((txt, idx) => (
                                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-400 font-medium group-hover:text-slate-200 transition-colors">
                                        <span className={`mt-1.5 w-1 h-1 rounded-full bg-${item.color}-400 shrink-0`}></span>
                                        {txt}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* Growth & Hashtags (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-4 md:gap-6">
            <Card title="نصائح النمو" icon={Sparkles} accentColor="yellow" className="flex-1">
                 <div className="space-y-4">
                    {data.growthTips.slice(0, 3).map((tip, i) => (
                        <div key={i} className="flex gap-3">
                            <div className="w-6 h-6 rounded-full bg-yellow-500/10 text-yellow-400 flex items-center justify-center text-xs font-bold shrink-0 border border-yellow-500/20">
                                {i + 1}
                            </div>
                            <p className="text-sm text-slate-300 font-medium leading-snug">{tip}</p>
                        </div>
                    ))}
                 </div>
            </Card>

            <div className="p-6 rounded-[2rem] bg-indigo-600 relative overflow-hidden group hover:scale-[1.02] transition-transform duration-300">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-white/20 blur-2xl rounded-full animate-pulse"></div>
                
                <div className="relative z-10">
                    <div className="flex justify-between items-center mb-4">
                        <div className="flex items-center gap-2 text-white font-bold">
                            <Hash size={20} />
                            <span>الهاشتاجات النشطة</span>
                        </div>
                        <button onClick={copyHashtags} className="p-2 bg-white/20 rounded-lg hover:bg-white/30 text-white transition-colors active:scale-95">
                            <Copy size={16} />
                        </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {data.recommendedHashtags.slice(0, 8).map((tag, i) => (
                            <span key={i} className="text-xs font-medium text-indigo-100 bg-black/20 px-2 py-1 rounded-md hover:bg-white/20 cursor-pointer transition-colors">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>

        {/* Weekly Content Timeline (8 cols) */}
        <div className="lg:col-span-8">
            <Card title="خطة المحتوى الأسبوعية" icon={Calendar} accentColor="purple">
                <div className="relative mt-4">
                    {/* Timeline Line (Aligned for RTL: 20px from right + center of 44px dot) */}
                    <div className="absolute top-4 bottom-4 right-[22px] w-0.5 bg-gradient-to-b from-purple-500/50 via-indigo-500/20 to-transparent"></div>

                    <div className="space-y-6">
                        {data.contentPlan.map((day, i) => (
                            <div key={i} className="relative flex gap-4 md:gap-6 group/timeline hover:translate-x-[-4px] transition-transform duration-300">
                                {/* Timeline Dot */}
                                <div className="relative z-10 shrink-0 w-11 h-11 rounded-full bg-[#0f172a] border-2 border-white/10 group-hover/timeline:border-purple-500 group-hover/timeline:shadow-[0_0_15px_rgba(168,85,247,0.5)] transition-all flex items-center justify-center text-slate-400 group-hover/timeline:text-white font-bold text-xs">
                                    {i + 1}
                                </div>
                                
                                {/* Content Card */}
                                <div className="flex-1 bg-white/5 rounded-2xl p-4 md:p-5 border border-white/5 group-hover/timeline:bg-white/[0.08] group-hover/timeline:border-purple-500/20 transition-all relative overflow-hidden">
                                    {/* Format Badge */}
                                    <div className="absolute top-0 left-0 p-3">
                                         {day.format === 'Reel' && <Video size={16} className="text-pink-400" />}
                                         {day.format === 'Carousel' && <Layers size={16} className="text-purple-400" />}
                                         {day.format === 'Post' && <Image size={16} className="text-blue-400" />}
                                         {day.format === 'Story' && <Instagram size={16} className="text-orange-400" />}
                                    </div>

                                    <div className="mb-3 pr-2">
                                        <div className="flex items-center gap-3 mb-1">
                                            <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">{day.day}</span>
                                            <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-slate-400 border border-white/5">{day.format}</span>
                                        </div>
                                        <h4 className="text-base md:text-lg font-bold text-white leading-tight">{day.topic}</h4>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-4 mt-4 pt-4 border-t border-white/5">
                                        <div>
                                            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1 block">الفكرة</span>
                                            <p className="text-sm text-slate-300 leading-snug">{day.idea}</p>
                                        </div>
                                        <div className="bg-black/20 rounded-xl p-3 border border-white/5 group-hover/timeline:border-indigo-500/30 group-hover/timeline:bg-indigo-500/5 transition-colors">
                                            <span className="text-[10px] text-indigo-400 uppercase font-bold tracking-widest mb-1 block flex items-center gap-1">
                                                <Zap size={10} /> Hook (الخاطف)
                                            </span>
                                            <p className="text-sm text-white font-medium italic">"{day.hook}"</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </Card>
        </div>

        {/* Posting Times & Engagement (Full Width Bottom) */}
        <div className="lg:col-span-12 grid md:grid-cols-2 gap-6">
             <div className="rounded-[2rem] bg-gradient-to-r from-blue-900/20 to-cyan-900/20 border border-blue-500/20 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between relative overflow-hidden group hover:border-cyan-500/40 transition-colors">
                 <div className="absolute inset-0 bg-blue-500/5 blur-3xl"></div>
                 <div className="relative z-10 w-full md:w-auto text-center md:text-right mb-4 md:mb-0">
                     <h4 className="text-xl font-bold text-white mb-2">أوقات النشر الذهبية</h4>
                     <div className="flex flex-wrap justify-center md:justify-start gap-2 md:gap-3 mt-4">
                         {data.postingTimes.slice(0, 3).map((time, i) => (
                             <span key={i} className="px-4 py-2 bg-[#0f172a] rounded-xl text-cyan-400 font-mono font-bold text-sm border border-cyan-500/30 shadow-lg hover:scale-105 transition-transform">
                                 {time}
                             </span>
                         ))}
                     </div>
                 </div>
                 <Clock size={48} className="text-blue-500/20 relative z-10 group-hover:text-blue-500/40 group-hover:rotate-12 transition-all duration-500" />
             </div>

             <div className="rounded-[2rem] bg-[#0f172a] border border-white/5 p-6 md:p-8 flex flex-col justify-center relative group hover:border-emerald-500/30 transition-colors">
                 <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                 <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <Activity size={20} className="text-emerald-400" />
                    استراتيجية التفاعل
                 </h4>
                 <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                    {data.engagementStrategy.slice(0,3).map((st, i) => (
                        <span key={i} className="whitespace-nowrap px-4 py-2 rounded-lg bg-emerald-500/5 text-emerald-300 text-xs font-bold border border-emerald-500/10 hover:bg-emerald-500/10 transition-colors">
                            {st}
                        </span>
                    ))}
                 </div>
             </div>
        </div>

      </div>
    </div>
  );
};

export default AnalysisView;