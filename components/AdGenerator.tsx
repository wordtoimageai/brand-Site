import React, { useState } from 'react';
import { BrandProfile, AdFormat, GeneratedAsset, Language } from '../types';
import { generateAdImage } from '../services/geminiService';
import { useTranslation } from '../lib/translations';

interface AdGeneratorProps {
  profile: BrandProfile;
  onAssetGenerated: (asset: GeneratedAsset) => void;
  lang?: Language;
}

export const AdGenerator: React.FC<AdGeneratorProps> = ({ profile, onAssetGenerated, lang = 'en' }) => {
  const [selectedFormat, setSelectedFormat] = useState<AdFormat>(AdFormat.INSTAGRAM_POST);
  const [isGenerating, setIsGenerating] = useState(false);
  const [extraNotes, setExtraNotes] = useState('');
  const t = useTranslation(lang);
  
  // Custom aspect ratio state
  const [customWidth, setCustomWidth] = useState<string>('1920');
  const [customHeight, setCustomHeight] = useState<string>('1080');

  const formats = [
    { label: t.formatInstagramPost, value: AdFormat.INSTAGRAM_POST, icon: '📸', category: 'social' },
    { label: t.formatInstagramStory, value: AdFormat.INSTAGRAM_STORY, icon: '📱', category: 'social' },
    { label: t.formatFacebookAd, value: AdFormat.FACEBOOK_AD, icon: '👥', category: 'social' },
    { label: t.formatLinkedInPost, value: AdFormat.LINKEDIN_BANNER, icon: '💼', category: 'social' },
    { label: t.formatTwitterPost, value: AdFormat.TWITTER_POST, icon: '🐦', category: 'social' },
    { label: t.formatPinterestPin, value: AdFormat.PINTEREST_PIN, icon: '📌', category: 'social' },
    { label: t.formatTumblrPost, value: AdFormat.TUMBLR_POST, icon: '🧪', category: 'social' },
    { label: t.customRatio, value: AdFormat.CUSTOM, icon: '📐', category: 'social' },
    { label: t.formatBrandingKit, value: AdFormat.BRANDING_KIT, icon: '🎨', category: 'startup' },
    { label: t.formatStartupCover, value: AdFormat.STARTUP_COVER, icon: '🏙️', category: 'startup' },
    { label: t.formatLaptopMockup, value: AdFormat.WEBSITE_MOCKUP, icon: '💻', category: 'mockup' },
    { label: t.formatMobileMockup, value: AdFormat.WEBSITE_MOCKUP_MOBILE, icon: '📱', category: 'mockup' },
    { label: t.formatPremiumScreenshot, value: AdFormat.WEBSITE_SCREENSHOT, icon: '🖼️', category: 'mockup' },
  ];

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const dimensions = selectedFormat === AdFormat.CUSTOM 
        ? { width: parseInt(customWidth) || 1000, height: parseInt(customHeight) || 1000 }
        : undefined;

      const url = await generateAdImage(profile, selectedFormat, extraNotes, dimensions);
      onAssetGenerated({
        id: Math.random().toString(36).substr(2, 9),
        imageUrl: url,
        format: selectedFormat,
        timestamp: Date.now(),
        prompt: extraNotes || (selectedFormat === AdFormat.CUSTOM ? `${customWidth}x${customHeight}` : `${selectedFormat} Graphic`),
        type: selectedFormat.toString().includes('MOCKUP') ? 'mockup' : 'ad'
      });
      setExtraNotes('');
    } catch (err) {
      console.error("Generation failed:", err);
      alert(t.genFailed);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="glass mt-8 p-8 rounded-3xl space-y-8 border-slate-200 dark:border-blue-500/10 transition-all">
      <div className="space-y-6">
        <h3 className="text-xl font-black flex items-center gap-2 dark:text-white transition-colors">
          <span className="p-2 bg-blue-500/20 text-blue-500 dark:text-blue-400 rounded-xl">🎨</span>
          {t.designAssets}
        </h3>
        
        <div className="space-y-8">
          <div>
            <span className="text-xs uppercase tracking-widest text-slate-400 dark:text-slate-500 font-bold mb-3 block">{t.socialCat}</span>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {formats.filter(f => f.category === 'social' && f.value !== AdFormat.CUSTOM).map((f) => (
                <button
                  key={f.value}
                  onClick={() => setSelectedFormat(f.value)}
                  className={`p-4 rounded-2xl border transition-all flex flex-col items-center gap-2 text-center group ${
                    selectedFormat === f.value 
                      ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/20' 
                      : 'bg-white dark:bg-slate-800/30 border-slate-200 dark:border-slate-700/50 text-slate-500 dark:text-slate-400 hover:border-blue-300 dark:hover:border-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <span className={`text-2xl transition-transform duration-300 ${selectedFormat === f.value ? 'scale-110' : 'group-hover:scale-110'}`}>
                    {f.icon}
                  </span>
                  <span className="text-xs font-semibold">{f.label}</span>
                </button>
              ))}
              
              {/* Custom Ratio Button ALWAYS at the end of social */}
              {formats.filter(f => f.value === AdFormat.CUSTOM).map((f) => (
                <button
                  key={f.value}
                  onClick={() => setSelectedFormat(f.value)}
                  className={`p-4 rounded-2xl border transition-all flex flex-col items-center gap-2 text-center group ${
                    selectedFormat === f.value 
                      ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/20' 
                      : 'bg-white dark:bg-slate-800/30 border-slate-200 dark:border-slate-700/50 text-slate-500 dark:text-slate-400 hover:border-blue-300 dark:hover:border-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <span className={`text-2xl transition-transform duration-300 ${selectedFormat === f.value ? 'scale-110' : 'group-hover:scale-110'}`}>
                    {f.icon}
                  </span>
                  <span className="text-xs font-semibold">{f.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="text-xs uppercase tracking-widest text-slate-400 dark:text-slate-500 font-bold mb-3 block">{t.brandingCat}</span>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {formats.filter(f => f.category === 'startup').map((f) => (
                <button
                  key={f.value}
                  onClick={() => setSelectedFormat(f.value)}
                  className={`p-4 rounded-2xl border transition-all flex flex-col items-center gap-2 text-center group ${
                    selectedFormat === f.value 
                      ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/20' 
                      : 'bg-white dark:bg-slate-800/30 border-slate-200 dark:border-slate-700/50 text-slate-500 dark:text-slate-400 hover:border-blue-300 dark:hover:border-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <span className={`text-2xl transition-transform duration-300 ${selectedFormat === f.value ? 'scale-110' : 'group-hover:scale-110'}`}>
                    {f.icon}
                  </span>
                  <span className="text-xs font-semibold">{f.label}</span>
                </button>
              ))}
            </div>
          </div>

          {selectedFormat === AdFormat.CUSTOM && (
            <div className="p-6 bg-blue-500/5 border border-blue-500/20 rounded-2xl animate-in zoom-in-95 duration-300">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase">{t.width}</label>
                  <input 
                    type="number" 
                    value={customWidth}
                    onChange={(e) => setCustomWidth(e.target.value)}
                    className="w-full px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-900 dark:text-white text-sm"
                    placeholder="1920"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase">{t.height}</label>
                  <input 
                    type="number" 
                    value={customHeight}
                    onChange={(e) => setCustomHeight(e.target.value)}
                    className="w-full px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-900 dark:text-white text-sm"
                    placeholder="1080"
                  />
                </div>
              </div>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-3 italic">
                {t.mappingNote}
              </p>
            </div>
          )}

          <div>
            <span className="text-xs uppercase tracking-widest text-slate-400 dark:text-slate-500 font-bold mb-3 block">{t.mockupCat}</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {formats.filter(f => f.category === 'mockup').map((f) => (
                <button
                  key={f.value}
                  onClick={() => setSelectedFormat(f.value)}
                  className={`p-4 rounded-2xl border transition-all flex items-center gap-4 group ${
                    selectedFormat === f.value 
                      ? 'bg-purple-600 border-purple-500 text-white shadow-lg shadow-purple-500/20' 
                      : 'bg-white dark:bg-slate-800/30 border-slate-200 dark:border-slate-700/50 text-slate-500 dark:text-slate-400 hover:border-purple-300 dark:hover:border-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <span className={`text-3xl transition-transform duration-300 ${selectedFormat === f.value ? 'scale-110' : 'group-hover:scale-110'}`}>
                    {f.icon}
                  </span>
                  <div className="text-left">
                    <span className="text-sm font-bold block">{f.label}</span>
                    <span className="text-[10px] opacity-60">{t.highFidelity}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <label className="block text-sm font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
          {t.customLabel}
        </label>
        <textarea
          value={extraNotes}
          onChange={(e) => setExtraNotes(e.target.value)}
          placeholder={t.customPlaceholder}
          className="w-full h-32 px-4 py-3 bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all text-slate-900 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-600 resize-none shadow-sm dark:shadow-none"
        />
      </div>

      <button
        onClick={handleGenerate}
        disabled={isGenerating}
        className={`w-full py-4 text-white font-bold rounded-2xl transition-all shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 text-lg group bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-blue-600/20`}
      >
        {isGenerating ? (
          <>
            <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            {t.generating}
          </>
        ) : (
          <>
            <span>{t.generateBtn}</span>
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </>
        )}
      </button>
    </div>
  );
};