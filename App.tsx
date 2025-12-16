import React, { useState, useRef } from 'react';
import { analyzeUrl } from './services/geminiService';
import AnalysisView from './components/AnalysisView';
import { AnalysisResult, GroundingSource } from './types';
import { Search, Loader2, Sparkles, ArrowRight, Image as ImageIcon, X, Upload, MessageCircle, HeartPulse, Zap, ShieldAlert, Instagram, Twitter, Linkedin, Facebook } from 'lucide-react';

export default function App() {
  const [url, setUrl] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [sources, setSources] = useState<GroundingSource[]>([]);
  const [error, setError] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError("حجم الصورة يجب أن يكون أقل من 5 ميجابايت");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setSelectedImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const { data, sources } = await analyzeUrl(url, selectedImage);
      setResult(data);
      setSources(sources);
    } catch (err: any) {
      setError(err.message || "حدث خطأ غير متوقع أثناء التحليل.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white pb-10 flex flex-col selection:bg-indigo-500/30 overflow-x-hidden relative">
      
      {/* 1. Tech/Cyber Background Layer */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Gradients */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-900/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-900/10 rounded-full blur-[120px]"></div>
        
        {/* Floating Social Icons (Low Opacity) */}
        <Instagram className="absolute top-20 left-10 text-white/5 w-16 h-16 rotate-12 animate-pulse" />
        <Twitter className="absolute bottom-40 right-20 text-white/5 w-24 h-24 -rotate-12 animate-pulse duration-[3000ms]" />
        <Linkedin className="absolute top-1/3 right-10 text-white/5 w-12 h-12 rotate-45 animate-pulse duration-[5000ms]" />
        <Facebook className="absolute bottom-20 left-1/4 text-white/5 w-14 h-14 -rotate-6 animate-pulse duration-[4000ms]" />
        <HeartPulse className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-indigo-500/5 w-96 h-96 animate-pulse duration-[8000ms]" />

        {/* Pulse Lines / Grid Pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
             <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                 <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
             </pattern>
             <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
        
        {/* EKG Line Graphic */}
        <div className="absolute top-1/2 w-full h-32 opacity-10">
            <svg viewBox="0 0 500 150" preserveAspectRatio="none" className="w-full h-full stroke-indigo-500 fill-none" strokeWidth="2">
                <path d="M0,75 L100,75 L110,40 L120,110 L130,75 L200,75 L210,20 L220,130 L230,75 L500,75" vectorEffect="non-scaling-stroke" />
            </svg>
        </div>
      </div>

      {/* Navbar */}
      <nav className="border-b border-white/5 sticky top-0 z-50 glass-panel">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-default">
            <div className="relative">
              <div className="absolute inset-0 bg-indigo-500 blur-lg opacity-50 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center text-white border border-white/10 shadow-xl">
                <HeartPulse size={22} className="animate-pulse" />
              </div>
            </div>
            <h1 className="text-3xl font-black tracking-tighter text-white">
              نبض
              <span className="text-indigo-500">.</span>
            </h1>
          </div>
          <div className="flex items-center gap-4">
             <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/5">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-xs text-slate-300 font-bold">النظام متصل</span>
             </div>
          </div>
        </div>
      </nav>

      <div className="flex-grow container mx-auto px-4 pt-12 md:pt-20 max-w-6xl relative z-10">
        
        {/* Hero Section */}
        {!result && !loading && (
          <div className="text-center space-y-8 mb-16 animate-fade-in relative">
            
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-indigo-300 text-sm font-bold mb-4 hover:bg-white/10 transition-colors">
                <Zap size={14} className="fill-indigo-300" />
                تحليل دقيق بعمق الذكاء الاصطناعي
            </div>

            <h2 className="text-5xl md:text-7xl font-black text-white leading-tight tracking-tight">
              لا تترك نموك للصدفة.. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 drop-shadow-2xl">
                 استمع لنبض أرقامك الحقيقي
              </span>
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed font-light">
              نظام "نبض" هو شريكك الذكي الذي يقرأ ما بين السطور، يحول بياناتك الجامدة إلى خطة سيطرة رقمية، ويضعك على الطريق الصحيح للريادة.
            </p>
          </div>
        )}

        {/* Input Form */}
        <div className={`transition-all duration-700 ease-in-out transform ${result ? 'mb-10 scale-95 opacity-90 hover:scale-100 hover:opacity-100' : 'max-w-3xl mx-auto mb-24'}`}>
          <form onSubmit={handleSubmit} className="relative group perspective-1000">
            {/* 3D Glow Effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl blur-lg opacity-40 group-hover:opacity-70 transition duration-500"></div>
            
            <div className="relative bg-[#0f172a] rounded-2xl border border-white/10 shadow-2xl overflow-hidden backdrop-blur-xl">
              
              {/* URL Input */}
              <div className="flex items-center border-b border-white/5 p-2">
                <div className="pl-4 pr-4 text-indigo-400">
                  <Search size={24} />
                </div>
                <input
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="ضع رابط المنصة هنا (Instagram, Twitter, LinkedIn...)"
                  className="w-full py-5 bg-transparent border-none outline-none text-white placeholder:text-slate-500 font-medium text-lg"
                  disabled={loading}
                />
              </div>

              {/* Image Input Area */}
              <div className="px-6 py-5 bg-[#1e293b]/50 flex flex-col md:flex-row items-center justify-between gap-6">
                
                {/* File Upload Button/State */}
                <div className="flex-1 w-full">
                  {!selectedImage ? (
                    <div 
                      onClick={() => fileInputRef.current?.click()}
                      className="cursor-pointer border-2 border-dashed border-white/10 hover:border-indigo-500/50 rounded-xl p-4 flex items-center justify-center gap-4 text-slate-400 hover:bg-white/5 transition-all group/upload"
                    >
                      <input 
                        type="file" 
                        ref={fileInputRef} 
                        className="hidden" 
                        accept="image/*"
                        onChange={handleImageUpload}
                        disabled={loading}
                      />
                      <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center group-hover/upload:bg-indigo-500 group-hover/upload:text-white transition-colors">
                         <ImageIcon size={20} />
                      </div>
                      <span className="text-sm font-medium">ارفق لقطة شاشة (Screenshot) لنتائج أدق</span>
                    </div>
                  ) : (
                    <div className="relative inline-flex items-center gap-4 bg-indigo-900/20 p-3 pr-4 rounded-xl border border-indigo-500/30">
                      <div className="w-14 h-14 rounded-lg overflow-hidden border border-white/10 shadow-lg">
                        <img src={selectedImage} alt="Preview" className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-bold text-white">تم ارفاق الصورة بنجاح</p>
                        <p className="text-xs text-slate-400">جاهز للتحليل البصري</p>
                      </div>
                      <button 
                        type="button"
                        onClick={removeImage}
                        className="p-2 hover:bg-red-500/20 text-slate-400 hover:text-red-400 rounded-full transition-colors"
                      >
                        <X size={18} />
                      </button>
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading || !url}
                  className={`w-full md:w-auto px-10 py-4 rounded-xl font-bold text-white transition-all flex items-center justify-center gap-3 shadow-lg transform hover:-translate-y-1 ${
                    loading || !url 
                      ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-white/5' 
                      : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 border border-white/10 shadow-indigo-500/20'
                  }`}
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin" size={20} />
                      <span>جاري المعالجة...</span>
                    </>
                  ) : (
                    <>
                      <span className="text-lg">بدء الفحص</span>
                      <ArrowRight size={20} className="rotate-180" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>

          {/* Tips under form */}
          {!result && (
            <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm text-slate-500 font-medium">
               <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div> تحليل الصور بالذكاء الاصطناعي</span>
               <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-pink-500"></div> بحث مباشر للبيانات</span>
            </div>
          )}

          {error && (
            <div className="mt-6 p-4 bg-red-950/30 text-red-400 rounded-xl border border-red-500/20 flex items-center gap-3 animate-shake text-sm font-bold backdrop-blur-md">
              <ShieldAlert size={18} />
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Loading State Overlay */}
        {loading && !result && (
          <div className="max-w-2xl mx-auto text-center space-y-6 animate-pulse">
            <div className="h-40 bg-slate-800/50 rounded-2xl w-full border border-white/5 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 animate-shimmer"></div>
            </div>
            <div className="grid grid-cols-2 gap-6">
               <div className="h-32 bg-slate-800/50 rounded-2xl border border-white/5"></div>
               <div className="h-32 bg-slate-800/50 rounded-2xl border border-white/5"></div>
            </div>
            <p className="text-indigo-400 pt-4 font-bold text-lg animate-bounce">
                {selectedImage 
                  ? "جاري مسح بكسلات الصورة واستخراج البيانات..."
                  : "جاري الاتصال بقواعد البيانات وتحليل المحتوى..."}
            </p>
          </div>
        )}

        {/* Results View */}
        {result && (
          <AnalysisView data={result} sources={sources} />
        )}
      </div>

      {/* Footer - Blended Signature Style */}
      <footer className="mt-auto pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
        {/* Giant Watermark Background Text */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[5rem] md:text-[8rem] lg:text-[10rem] font-black text-white/[0.02] whitespace-nowrap select-none pointer-events-none tracking-tighter">
             SAMER ATTAR
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
            <div className="mb-6 animate-fade-in">
                <p className="text-slate-400 text-sm md:text-base font-medium mb-2">
                    هل أعجبتك الخطة؟ 
                    <span className="text-indigo-400 block md:inline md:mr-1 font-bold">
                        دعنا نحولها إلى أرقام ونتائج حقيقية
                    </span>
                </p>
            </div>

            <a 
              href="https://wa.me/9647501787725" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block group relative"
            >
              <div className="absolute -inset-6 bg-gradient-to-r from-indigo-500/0 via-indigo-500/5 to-purple-500/0 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              
              <div className="flex flex-col items-center relative">
                 <span className="text-[10px] md:text-xs text-slate-500 uppercase tracking-[0.4em] mb-3 group-hover:text-indigo-300 transition-colors">
                    Growth Partner
                 </span>
                 <span className="text-5xl md:text-7xl font-black bg-clip-text text-transparent bg-gradient-to-b from-white via-slate-200 to-slate-600 group-hover:from-white group-hover:to-indigo-200 transition-all duration-500 pb-2 tracking-tight">
                    سامر عطار
                 </span>
                 <div className="flex items-center gap-2 text-xs md:text-sm text-slate-500 font-bold mt-4 px-4 py-2 rounded-full border border-transparent group-hover:border-indigo-500/20 group-hover:bg-indigo-500/10 group-hover:text-indigo-300 transition-all duration-300">
                    <span>اضغط لحجز استشارتك</span>
                    <ArrowRight size={14} className="-rotate-45 group-hover:rotate-180 group-hover:text-white transition-all duration-500" />
                 </div>
              </div>
            </a>
        </div>
      </footer>
    </div>
  );
}