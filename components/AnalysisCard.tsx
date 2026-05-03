
import React from 'react';
import { BrandProfile, Language } from '../types';
import { useTranslation } from '../lib/translations';

interface AnalysisCardProps {
  profile: BrandProfile;
  lang?: Language;
}

export const AnalysisCard: React.FC<AnalysisCardProps> = ({ profile, lang = 'en' }) => {
  const t = useTranslation(lang);
  
  return (
    <div className="glass p-8 rounded-3xl border-slate-200 dark:border-white/5 relative overflow-hidden group transition-all">
      <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity text-slate-900 dark:text-white">
        <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
        </svg>
      </div>

      <div className="relative space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-black uppercase tracking-[0.2em] text-blue-500 mb-2 block">
              {t.brandProfile}
            </span>
            <h2 className="text-4xl font-black text-slate-900 dark:text-white transition-colors">{profile.name}</h2>
            <p className="text-slate-600 dark:text-slate-300 mt-4 leading-relaxed max-w-2xl transition-colors">
              {profile.description}
            </p>
          </div>
          <div className="px-4 py-2 bg-slate-100 dark:bg-white/5 rounded-xl border border-slate-200 dark:border-white/10 backdrop-blur-sm shrink-0 transition-all">
            <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 block mb-1">{t.tagline}</span>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-300 italic transition-colors">"{profile.tagline}"</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-8 border-t border-slate-200 dark:border-white/5 transition-colors">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="p-2 bg-purple-500/20 text-purple-600 dark:text-purple-400 rounded-lg text-sm transition-colors">✨</span>
              <h4 className="font-bold text-slate-700 dark:text-slate-200 text-sm transition-colors">{t.vibe}</h4>
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed bg-slate-100 dark:bg-slate-800/20 p-4 rounded-2xl border border-slate-200 dark:border-white/5 uppercase tracking-wider text-[10px] font-black transition-all">
              {profile.vibe}
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="p-2 bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-lg text-sm transition-colors">🎯</span>
              <h4 className="font-bold text-slate-700 dark:text-slate-200 text-sm transition-colors">{t.target}</h4>
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed bg-slate-100 dark:bg-slate-800/20 p-4 rounded-2xl border border-slate-200 dark:border-white/5 transition-all">
              {profile.targetAudience}
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="p-2 bg-amber-500/20 text-amber-600 dark:text-amber-400 rounded-lg text-sm transition-colors">🎨</span>
              <h4 className="font-bold text-slate-700 dark:text-slate-200 text-sm transition-colors">{t.palette}</h4>
            </div>
            <div className="flex gap-2 bg-slate-100 dark:bg-slate-800/20 p-3 rounded-2xl border border-slate-200 dark:border-white/5 transition-all">
              {profile.colors.map((color, i) => (
                <div key={i} className="group relative">
                  <div 
                    className="w-10 h-10 rounded-full border border-white/20 dark:border-white/20 shadow-lg cursor-help transition-transform hover:scale-110" 
                    style={{ backgroundColor: color.includes('#') || color.startsWith('rgb') ? color : 'transparent' }}
                  />
                  <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[8px] font-mono text-slate-400 dark:text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">
                    {color}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4 pt-8 border-t border-slate-200 dark:border-white/5 transition-colors">
          <div className="flex items-center gap-3">
            <span className="p-2 bg-blue-500/20 text-blue-600 dark:text-blue-400 rounded-lg text-sm transition-colors">🚀</span>
            <h4 className="font-bold text-slate-700 dark:text-slate-200 text-sm transition-colors">{t.features}</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {profile.keyFeatures.map((feature, i) => (
              <span key={i} className="px-4 py-2 bg-blue-500/5 dark:bg-blue-500/5 border border-blue-200 dark:border-blue-500/20 text-blue-600 dark:text-blue-400 rounded-full text-xs font-semibold transition-all">
                {feature}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
