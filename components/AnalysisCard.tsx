
import React from 'react';
import { BrandProfile, Language } from '../types';

interface AnalysisCardProps {
  profile: BrandProfile;
  lang?: Language;
}

export const AnalysisCard: React.FC<AnalysisCardProps> = ({ profile, lang = 'en' }) => {
  const labels = {
    targetAudience: lang === 'bn' ? 'টার্গেট অডিয়েন্স' : 'Target Audience',
    vibe: lang === 'bn' ? 'ব্র্যান্ড ভাইব ও নান্দনিকতা' : 'Vibe & Aesthetic',
    colors: lang === 'bn' ? 'কালার প্যালেট' : 'Color Palette',
    features: lang === 'bn' ? 'মূল বৈশিষ্ট্যসমূহ' : 'Key Features'
  };

  return (
    <div className="glass p-8 rounded-3xl animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="flex-1 space-y-6">
          <div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              {profile.name}
            </h2>
            <p className="text-blue-400 font-medium italic mt-1">{profile.tagline}</p>
          </div>
          
          <p className="text-slate-300 leading-relaxed">
            {profile.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-widest text-slate-500 font-bold">{labels.targetAudience}</span>
              <p className="text-slate-200">{profile.targetAudience}</p>
            </div>
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-widest text-slate-500 font-bold">{labels.vibe}</span>
              <p className="text-slate-200">{profile.vibe}</p>
            </div>
          </div>
        </div>

        <div className="w-full md:w-64 space-y-6">
          <div className="space-y-3">
            <span className="text-xs uppercase tracking-widest text-slate-500 font-bold">{labels.colors}</span>
            <div className="flex flex-wrap gap-2">
              {profile.colors.map((color, i) => (
                <div key={i} className="flex flex-col items-center gap-1">
                  <div 
                    className="w-10 h-10 rounded-full border border-slate-600 shadow-inner" 
                    style={{ backgroundColor: color.includes('#') || color.startsWith('rgb') ? color : 'transparent' }} 
                  />
                  <span className="text-[10px] text-slate-400 font-mono uppercase">{color}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <span className="text-xs uppercase tracking-widest text-slate-500 font-bold">{labels.features}</span>
            <div className="flex flex-wrap gap-2">
              {profile.keyFeatures.map((feat, i) => (
                <span key={i} className="px-3 py-1 bg-slate-800/80 rounded-full text-xs text-slate-300 border border-slate-700">
                  {feat}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
