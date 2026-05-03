
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrandProfile, GeneratedAsset, Language } from './types';
import { analyzeBrand } from './services/geminiService';
import { WebsiteInput } from './components/WebsiteInput';
import { AnalysisCard } from './components/AnalysisCard';
import { AdGenerator } from './components/AdGenerator';

const App = () => {
  const [profile, setProfile] = useState<BrandProfile | null>(null);
  const [assets, setAssets] = useState<GeneratedAsset[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lang, setLang] = useState<Language>('en');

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
      setError(lang === 'bn' ? "ব্র্যান্ড বিশ্লেষণ করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।" : "Failed to analyze. Please try again.");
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
    <div className="min-h-screen pb-20 px-4 md:px-8 max-w-7xl mx-auto relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-[20%] right-[-10%] w-[30%] h-[30%] bg-indigo-600/10 rounded-full blur-[100px] -z-10" />

      <header className={`py-12 text-center max-w-4xl mx-auto transition-all duration-700 ${profile ? 'pb-8' : 'pt-24 pb-16'}`}>
        <div className="inline-flex items-center justify-center p-3 bg-blue-600/10 rounded-2xl mb-6 ring-1 ring-blue-500/20">
          <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <h1 className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-b from-white to-slate-500 bg-clip-text text-transparent tracking-tight">
          {lang === 'bn' ? 'সাইটভাইব প্রো' : 'SiteVibe Pro'}
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          {lang === 'bn' 
            ? 'আপনার ব্র্যান্ডের জন্য প্রোডাকশন-রেডি এআই (AI) গ্রাফিক্স তৈরি করুন মুহূর্তের মধ্যেই।' 
            : 'Instantly transform any website or screenshot into high-fidelity social media and marketing assets.'}
        </p>

        {profile && (
          <button 
            onClick={resetAnalysis}
            className="mt-8 px-6 py-2 rounded-full border border-slate-700 text-slate-400 text-sm hover:bg-slate-800 transition-colors"
          >
            {lang === 'bn' ? 'নতুন করে শুরু করুন' : 'Start New Analysis'}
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
                  title: lang === 'bn' ? 'স্মার্ট বিশ্লেষণ' : 'Deep Analysis', 
                  desc: lang === 'bn' ? 'এআই দিয়ে আপনার ওয়েবসাইটের ব্র্যান্ড গাইডলাইন শনাক্ত করুন।' : 'Identify brand colors, vibe, and audience with Gemini 3 Pro reasoning.',
                  icon: '🔍'
                },
                { 
                  title: lang === 'bn' ? 'মাল্টি-ফরম্যাট জেনারেশন' : 'Multi-Format Export', 
                  desc: lang === 'bn' ? 'ইনস্টাগ্রাম, ফেসবুক ও মকআপের জন্য বিভিন্ন ফরম্যাটে অ্যাসেট তৈরি করুন।' : 'Generate assets for Instagram, Facebook, and high-end device mockups.',
                  icon: '📐'
                },
                { 
                  title: lang === 'bn' ? 'প্রিমিয়াম কোয়ালিটি' : 'Production Ready', 
                  desc: lang === 'bn' ? 'সরাসরি ব্যবহারের উপযোগী হাই-রেজোলিউশন ইমেজ ডাউনলোড করুন।' : 'Download 8K quality marketing materials optimized for any platform.',
                  icon: '✨'
                }
              ].map((f, i) => (
                <div key={i} className="glass p-8 rounded-3xl border-slate-700/30 hover:border-blue-500/30 transition-all group">
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform inline-block">{f.icon}</div>
                  <h3 className="text-xl font-bold mb-2 text-white">{f.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </section>

            {/* How it Works Stepper */}
            <section className="text-center space-y-12">
              <h2 className="text-3xl font-bold">{lang === 'bn' ? 'এটি যেভাবে কাজ করে' : 'The Creative Workflow'}</h2>
              <div className="flex flex-col md:flex-row items-center justify-center gap-12 relative">
                <div className="absolute top-1/2 left-0 w-full h-px bg-slate-800 hidden md:block -z-10" />
                {[
                  { step: '01', title: lang === 'bn' ? 'ইনপুট দিন' : 'Analyze', desc: lang === 'bn' ? 'লিঙ্ক বা স্ক্রিনশট দিন' : 'Enter a URL or upload a file' },
                  { step: '02', title: lang === 'bn' ? 'ডিজাইন করুন' : 'Generate', desc: lang === 'bn' ? 'ফরম্যাট ও ফোকাস নির্বাচন করুন' : 'Pick a platform and custom focus' },
                  { step: '03', title: lang === 'bn' ? 'ডাউনলোড' : 'Download', desc: lang === 'bn' ? 'রেডি ইমেজ সংগ্রহ করুন' : 'Get your pixel-perfect assets' }
                ].map((s, i) => (
                  <div key={i} className="bg-slate-900 border border-slate-800 p-8 rounded-2xl w-full max-w-xs relative group hover:border-blue-500/50 transition-colors">
                    <span className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-blue-600 text-white text-xs font-black rounded-full shadow-lg">
                      {s.step}
                    </span>
                    <h4 className="text-lg font-bold text-white mb-2 mt-2">{s.title}</h4>
                    <p className="text-slate-500 text-sm">{s.desc}</p>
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
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h3 className="text-2xl font-bold text-white">{lang === 'bn' ? 'ক্যাম্পেইন গ্যালারি' : 'Campaign Gallery'}</h3>
              <span className="text-sm text-slate-500">{assets.length} {lang === 'bn' ? 'টি অ্যাসেট তৈরি হয়েছে' : 'assets generated'}</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {assets.map((asset) => (
                <div key={asset.id} className="glass rounded-2xl overflow-hidden group border border-slate-700/50 hover:border-blue-500/30 transition-all">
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
                        {lang === 'bn' ? 'ডাউনলোড অ্যাসেট' : 'Download Asset'}
                      </a>
                    </div>
                  </div>
                  <div className="p-4 bg-slate-900/50 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-blue-400 uppercase tracking-wider">{asset.format.replace(':', 'x')}</p>
                      <p className="text-[10px] text-slate-500 uppercase font-semibold mt-0.5">{new Date(asset.timestamp).toLocaleTimeString()}</p>
                    </div>
                    <button 
                      onClick={() => removeAsset(asset.id)}
                      className="p-2 text-slate-500 hover:text-red-400 transition-colors"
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

      <footer className="mt-48 py-12 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6 text-slate-500 text-sm">
        <p>&copy; 2026 SiteVibe Pro. Powered by Start BD</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-blue-400 transition-colors">Documentation</a>
        </div>
      </footer>
    </div>
  );
};

const container = document.getElementById('root');
const root = createRoot(container!);
root.render(<App />);
