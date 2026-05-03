
import React, { useState, useRef } from 'react';
import { Language } from '../types';
import { useTranslation } from '../lib/translations';

interface WebsiteInputProps {
  onAnalyze: (input: { url?: string, imageData?: string, mimeType?: string }) => void;
  isLoading: boolean;
  lang: Language;
  setLang: (l: Language) => void;
}

export const WebsiteInput: React.FC<WebsiteInputProps> = ({ onAnalyze, isLoading, lang, setLang }) => {
  const [url, setUrl] = useState('');
  const [preview, setPreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<{ data: string; type: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const t = useTranslation(lang);

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: 'en', label: 'English', flag: '🇺🇸' },
    { code: 'bn', label: 'বাংলা', flag: '🇧🇩' },
    { code: 'es', label: 'Español', flag: '🇪🇸' },
    { code: 'fr', label: 'Français', flag: '🇫🇷' },
    { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      onAnalyze({ url: url.trim() });
    } else if (imageFile) {
      onAnalyze({ imageData: imageFile.data, mimeType: imageFile.type });
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        setPreview(reader.result as string);
        setImageFile({ data: base64String, type: file.type });
        setUrl(''); // Clear URL if image is uploaded
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto mb-12 animate-in slide-in-from-bottom-10 duration-700">
      <div className="flex justify-end mb-4 gap-2 overflow-x-auto pb-2 no-scrollbar">
        {languages.map((l) => (
          <button 
            key={l.code}
            onClick={() => setLang(l.code)}
            className={`px-3 py-1.5 rounded-full text-[10px] tracking-widest font-black border transition-all uppercase flex items-center gap-2 whitespace-nowrap ${
              lang === l.code 
                ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/20' 
                : 'bg-white border-slate-200 text-slate-500 dark:bg-slate-800/80 dark:border-slate-700 dark:text-slate-400 hover:border-blue-300 dark:hover:border-slate-500 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
          >
            <span>{l.flag}</span>
            <span>{l.label}</span>
          </button>
        ))}
      </div>

      <div className="glass p-2 rounded-[2.5rem] border-slate-200 dark:border-slate-700/50 shadow-2xl shadow-blue-900/10 dark:shadow-blue-900/20 transition-all">
        <form onSubmit={handleSubmit} className="flex flex-col gap-2">
          <div className="relative group">
            <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 group-focus-within:text-blue-500 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
              </svg>
            </div>
            <input
              type="text"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                if (e.target.value.trim()) {
                  setPreview(null);
                  setImageFile(null);
                }
              }}
              placeholder={t.placeholder}
              disabled={isLoading}
              className="w-full pl-14 pr-6 py-6 bg-transparent rounded-t-[2rem] focus:outline-none transition-all text-xl placeholder-slate-400 dark:placeholder-slate-600 text-slate-900 dark:text-white disabled:opacity-50"
            />
          </div>

          <div className="flex flex-col md:flex-row items-center gap-2 p-2">
            <div 
              onClick={() => !isLoading && fileInputRef.current?.click()}
              className={`flex-1 flex items-center justify-center gap-3 border-2 border-dashed rounded-[1.5rem] py-4 px-6 text-center cursor-pointer transition-all group ${
                isLoading 
                  ? 'opacity-50 cursor-not-allowed border-slate-200 dark:border-slate-800' 
                  : 'border-slate-200 dark:border-slate-800 hover:border-blue-500/50 hover:bg-blue-500/5'
              }`}
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileUpload} 
                className="hidden" 
                accept="image/*"
              />
              {preview ? (
                <div className="flex items-center gap-3">
                  <img src={preview} alt="Preview" className="h-8 w-8 object-cover rounded shadow-lg" />
                  <span className="text-sm font-bold text-blue-400">File Ready</span>
                </div>
              ) : (
                <>
                  <svg className="w-6 h-6 text-slate-500 group-hover:text-blue-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="text-slate-500 font-bold text-sm">{t.uploadBtn}</p>
                </>
              )}
            </div>
            
            <button
              type="submit"
              disabled={isLoading || (!url.trim() && !preview)}
              className="w-full md:w-auto px-12 py-5 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 text-white font-black rounded-[1.5rem] transition-all shadow-xl shadow-blue-600/20 flex items-center gap-3 justify-center min-w-[200px]"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  {t.analyzing}
                </>
              ) : (
                <>
                  <span>{t.analyzeBtn}</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
      <p className="text-center text-slate-600 text-[10px] mt-4 font-bold tracking-widest uppercase">
        Safe & Secure. No Credit Card Required.
      </p>
    </div>
  );
};
