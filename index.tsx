
import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrandProfile, GeneratedAsset, Language } from './types';
import { analyzeBrand } from './services/geminiService';
import { WebsiteInput } from './components/WebsiteInput';
import { AnalysisCard } from './components/AnalysisCard';
import { AdGenerator } from './components/AdGenerator';
import { useTranslation } from './lib/translations';

const App = () => {
  const [profile, setProfile] = useState<BrandProfile | null>(null);
  const [assets, setAssets] = useState<GeneratedAsset[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lang, setLang] = useState<Language>('en');
  const [isDark, setIsDark] = useState(true);
  const t = useTranslation(lang);

  // Apply theme to document
  useEffect(() => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [isDark]);

  const handleAnalyze = async (input: { url?: string, imageData?: string, mimeType?: string }) => {
    setIsAnalyzing(true);
    setError(null);
    try {
      const brandProfile = await analyzeBrand(input, lang);
      setProfile(brandProfile);
      // Smooth scroll to top when analysis finishes
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error(err);
      setError(t.analysisFailed);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleAssetGenerated = (asset: GeneratedAsset) => {
    setAssets(prev => [asset, ...prev]);
  };

  const removeAsset = (id: string) => {
    setAssets(prev => prev.filter(a => a.id !== id));
  };

  const resetAnalysis = () => {
    setProfile(null);
    setAssets([]);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-[#0f172a] text-slate-100' : 'bg-slate-50 text-slate-900'} pb-20 px-4 md:px-8 relative overflow-hidden`}>
      <div className="max-w-7xl mx-auto relative h-full">
        {/* Decorative Background Elements */}
        <div className={`absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full blur-[120px] -z-10 transition-opacity duration-1000 ${isDark ? 'bg-blue-600/10 opacity-100' : 'bg-blue-600/5 opacity-50'}`} />
        <div className={`absolute bottom-[20%] right-[-10%] w-[30%] h-[30%] rounded-full blur-[100px] -z-10 transition-opacity duration-1000 ${isDark ? 'bg-indigo-600/10 opacity-100' : 'bg-indigo-600/5 opacity-50'}`} />

        {/* Global Controls Overlay */}
        <div className="fixed top-6 right-6 z-50 flex items-center gap-3">
          <button
            onClick={() => setIsDark(!isDark)}
            className={`p-3 rounded-2xl border backdrop-blur-xl transition-all shadow-xl flex items-center gap-2 group ${
              isDark 
                ? 'bg-slate-800/80 border-slate-700 text-amber-400 shadow-amber-900/10' 
                : 'bg-white/80 border-slate-200 text-blue-600 shadow-blue-500/10'
            }`}
            title={isDark ? t.lightMode : t.darkMode}
          >
            {isDark ? (
              <>
                <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                </svg>
                <span className="text-[10px] uppercase font-black tracking-widest hidden group-hover:block">{t.lightMode}</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
                <span className="text-[10px] uppercase font-black tracking-widest hidden group-hover:block">{t.darkMode}</span>
              </>
            )}
          </button>
        </div>

        <header className={`py-12 text-center max-w-4xl mx-auto transition-all duration-700 ${profile ? 'pb-8' : 'pt-24 pb-16'}`}>
          <div className={`inline-flex items-center justify-center p-3 rounded-2xl mb-6 ring-1 transition-colors ${
            isDark ? 'bg-blue-600/10 ring-blue-500/20 text-blue-500' : 'bg-blue-600/5 ring-blue-500/10 text-blue-600'
          }`}>
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h1 className={`text-5xl md:text-7xl font-black mb-6 bg-clip-text text-transparent tracking-tight transition-all ${
            isDark ? 'bg-gradient-to-b from-white to-slate-500' : 'bg-gradient-to-b from-slate-900 to-slate-500'
          }`}>
            {t.title}
          </h1>
          <p className={`text-xl max-w-2xl mx-auto leading-relaxed transition-colors ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}>
            {t.subtitle}
          </p>

          {profile && (
            <button 
              onClick={resetAnalysis}
              className={`mt-8 px-6 py-2 rounded-full border transition-all text-sm ${
                isDark 
                  ? 'border-slate-700 text-slate-400 hover:bg-slate-800' 
                  : 'border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {t.startNew}
            </button>
          )}
        </header>

      <main className="space-y-16 relative">
        <div className="relative">
          {!profile && <div className="absolute inset-0 bg-blue-500/5 blur-3xl -z-10 rounded-full transform scale-75" />}
          <WebsiteInput onAnalyze={handleAnalyze} isLoading={isAnalyzing} lang={lang} setLang={setLang} />
        </div>

        {error && (
          <div className="p-4 bg-red-500/10 border border-red-500/50 rounded-xl text-red-400 text-center animate-pulse max-w-2xl mx-auto">
            {error}
          </div>
        )}

        {!profile && !isAnalyzing && (
          <div className="space-y-24 animate-in fade-in duration-1000">
            {/* Features Section */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { 
                  title: t.deepAnalysis, 
                  desc: t.deepAnalysisDesc,
                  icon: '🔍',
                  color: 'text-blue-500'
                },
                { 
                  title: t.multiFormat, 
                  desc: t.multiFormatDesc,
                  icon: '📐',
                  color: 'text-purple-500'
                },
                { 
                  title: t.productionReady, 
                  desc: t.productionReadyDesc,
                  icon: '✨',
                  color: 'text-emerald-500'
                }
              ].map((f, i) => (
                <div key={i} className={`glass p-8 rounded-3xl border transition-all group ${
                  isDark 
                    ? 'border-slate-700/30 hover:border-blue-500/30' 
                    : 'border-slate-200/50 hover:border-blue-500/20 shadow-xl shadow-slate-200/50'
                }`}>
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform inline-block">{f.icon}</div>
                  <h3 className={`text-xl font-bold mb-2 transition-colors ${
                    isDark ? 'text-white' : 'text-slate-900'
                  }`}>{f.title}</h3>
                  <p className={`text-sm leading-relaxed transition-colors ${
                    isDark ? 'text-slate-400' : 'text-slate-600'
                  }`}>{f.desc}</p>
                </div>
              ))}
            </section>

            {/* How it Works Stepper */}
            <section className="text-center space-y-12">
              <h2 className={`text-3xl font-bold transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>{t.howItWorks}</h2>
              <div className="flex flex-col md:flex-row items-center justify-center gap-12 relative px-4">
                <div className={`absolute top-1/2 left-0 w-full h-px hidden md:block -z-10 ${
                  isDark ? 'bg-slate-800' : 'bg-slate-200'
                }`} />
                {[
                  { step: '01', title: t.step1, desc: t.step1Desc },
                  { step: '02', title: t.step2, desc: t.step2Desc },
                  { step: '03', title: t.step3, desc: t.step3Desc }
                ].map((s, i) => (
                  <div key={i} className={`border p-8 rounded-2xl w-full max-w-xs relative group transition-all ${
                    isDark 
                      ? 'bg-slate-900 border-slate-800 text-white hover:border-blue-500/50' 
                      : 'bg-white border-slate-200 text-slate-900 hover:border-blue-500 shadow-lg shadow-slate-200/20'
                  }`}>
                    <span className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-blue-600 text-white text-xs font-black rounded-full shadow-lg">
                      {s.step}
                    </span>
                    <h4 className="text-lg font-bold mb-2 mt-2">{s.title}</h4>
                    <p className={`text-sm transition-colors ${isDark ? 'text-slate-500' : 'text-slate-600'}`}>{s.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {profile && (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <AnalysisCard profile={profile} lang={lang} />
            <AdGenerator profile={profile} onAssetGenerated={handleAssetGenerated} lang={lang} />
          </div>
        )}

        {assets.length > 0 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700 mt-20">
            <div className={`flex items-center justify-between border-b pb-4 ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
              <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{t.campaignGallery}</h3>
              <span className="text-sm text-slate-500">{assets.length} {t.assetsGenerated}</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {assets.map((asset) => (
                <div key={asset.id} className={`glass rounded-2xl overflow-hidden group border transition-all ${
                  isDark 
                    ? 'border-slate-700/50 hover:border-blue-500/30' 
                    : 'border-slate-200 hover:border-blue-500 shadow-xl shadow-slate-200/30'
                }`}>
                  <div className="aspect-square bg-slate-900 relative overflow-hidden">
                    <img 
                      src={asset.imageUrl} 
                      alt="Generated Ad" 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6 gap-3">
                      <p className="text-white text-sm font-medium line-clamp-2">{asset.prompt || "Default generation"}</p>
                      <a 
                        href={asset.imageUrl} 
                        download={`sitevibe-ad-${asset.id}.png`}
                        className="w-full py-2.5 bg-white text-black font-bold text-center rounded-xl hover:bg-blue-50 transition-colors shadow-lg"
                      >
                        {t.downloadAsset}
                      </a>
                    </div>
                  </div>
                  <div className={`p-4 flex items-center justify-between ${isDark ? 'bg-slate-900/50' : 'bg-slate-50'}`}>
                    <div>
                      <p className="text-xs font-bold text-blue-400 uppercase tracking-wider">{asset.format.replace(':', 'x')}</p>
                      <p className="text-[10px] text-slate-500 uppercase font-semibold mt-0.5">{new Date(asset.timestamp).toLocaleTimeString()}</p>
                    </div>
                    <button 
                      onClick={() => removeAsset(asset.id)}
                      className={`p-2 transition-colors ${isDark ? 'text-slate-500 hover:text-red-400' : 'text-slate-400 hover:text-red-500'}`}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <footer className={`mt-48 py-12 border-t flex flex-col md:flex-row items-center justify-between gap-6 text-sm transition-all ${
        isDark ? 'border-slate-800 text-slate-500' : 'border-slate-200 text-slate-500'
      }`}>
        <p>&copy; 2026 SiteVibe Pro. Powered by Start BD</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-blue-400 transition-colors">Documentation</a>
        </div>
      </footer>
    </div>
  </div>
  );
};

const container = document.getElementById('root');
const root = createRoot(container!);
root.render(<App />);
