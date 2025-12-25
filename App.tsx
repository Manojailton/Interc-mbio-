
import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { ViewType, WebUniversityResult, Scholarship, UserAccount } from './types';
import { SCHOLARSHIPS, COUNTRIES } from './constants';
import Layout from './components/Layout';
import ScholarshipCard from './components/ScholarshipCard';
import Dashboard from './components/Dashboard';
import Flights from './components/Flights';
import GPIAnalysis from './components/GPIAnalysis';
import LanguageChat from './components/LanguageChat';
import UniversitySelector from './components/UniversitySelector';
import AuthScreen from './components/AuthScreen';
import LandingPage from './components/LandingPage';
import { searchScholarshipsOnWeb } from './services/gemini';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [showAuth, setShowAuth] = useState(false);
  const [savedItems, setSavedItems] = useState<(Scholarship | WebUniversityResult)[]>([]);
  
  const [selectedCountry, setSelectedCountry] = useState<string>("");
  const [selectedProgram, setSelectedProgram] = useState<string>("");
  const [selectedUniversity, setSelectedUniversity] = useState<string>("");
  const [selectedFunding, setSelectedFunding] = useState<string>("");
  
  const [isSearching, setIsSearching] = useState(false);
  const [aiResults, setAiResults] = useState<Scholarship[]>([]);
  const [isUniSelectorOpen, setIsUniSelectorOpen] = useState(false);

  const resultsRef = useRef<HTMLDivElement>(null);
  const [myProfile, setMyProfile] = useState<any>(null);

  useEffect(() => {
    if (currentUser) {
      setMyProfile({
        name: currentUser.name,
        nickname: currentUser.nickname,
        avatar: currentUser.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${currentUser.nickname}`,
        bio: currentUser.bio || "Explorando o mundo através do Inter Search brasil.",
        followers: 124,
        following: 89,
        connections: 45,
        role: currentUser.role,
        coverImage: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1600"
      });
      setShowAuth(false);
    }
  }, [currentUser]);

  const handleSearchTrigger = useCallback(async () => {
    if (!selectedCountry && !selectedProgram && !selectedFunding && !selectedUniversity) return;
    
    setIsSearching(true);
    setAiResults([]);
    
    if (resultsRef.current) {
      resultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    try {
      const results = await searchScholarshipsOnWeb(
        selectedCountry || "Qualquer País", 
        selectedProgram || "Qualquer Nível",
        selectedUniversity !== "all" ? selectedUniversity : undefined,
        selectedFunding
      );
      setAiResults(results);
    } catch (e) {
      console.error("Search failed", e);
    } finally {
      setIsSearching(false);
    }
  }, [selectedCountry, selectedProgram, selectedUniversity, selectedFunding]);

  useEffect(() => {
    if (selectedUniversity || selectedFunding || selectedCountry || selectedProgram) {
      const timer = setTimeout(handleSearchTrigger, 500);
      return () => clearTimeout(timer);
    }
  }, [selectedUniversity, selectedFunding, selectedCountry, selectedProgram, handleSearchTrigger]);

  const allResults = useMemo(() => {
    const localFiltered = SCHOLARSHIPS.filter(s => {
      const matchesCountry = !selectedCountry || s.country === selectedCountry;
      const matchesLevel = !selectedProgram || s.level === selectedProgram;
      const matchesUni = !selectedUniversity || selectedUniversity === "all" || s.universityName === selectedUniversity;
      return matchesCountry && matchesLevel && matchesUni;
    });

    const combined = [...localFiltered, ...aiResults];
    const seen = new Set();
    return combined.filter(item => {
      const uniqueId = item.id || (item as any).title;
      if (seen.has(uniqueId)) return false;
      seen.add(uniqueId);
      return true;
    });
  }, [selectedCountry, selectedProgram, selectedUniversity, aiResults]);

  const toggleSave = (item: Scholarship | WebUniversityResult) => {
    const itemId = 'id' in item ? item.id : item.name;
    const isAlreadySaved = savedItems.some(s => ('id' in s ? s.id : s.name) === itemId);
    if (isAlreadySaved) {
      setSavedItems(prev => prev.filter(s => ('id' in s ? s.id : s.name) !== itemId));
    } else {
      setSavedItems(prev => [...prev, item]);
    }
  };

  const isSaved = (item: Scholarship | WebUniversityResult) => {
    const itemId = 'id' in item ? item.id : item.name;
    return savedItems.some(s => ('id' in s ? s.id : s.name) === itemId);
  };

  const openWhatsApp = () => {
    const msg = encodeURIComponent("Olá! Sou usuário da Inter Search Brasil e gostaria de suporte.");
    window.open(`https://wa.me/5571992934653?text=${msg}`, '_blank');
  };

  const WhatsAppButton = () => (
    <div className={`fixed bottom-8 right-6 md:bottom-10 md:right-10 z-[60] flex flex-col items-center gap-2 transition-all duration-300 ${currentView === 'chat' ? 'opacity-0 scale-0 pointer-events-none' : 'opacity-100 scale-100'}`}>
      <span className="bg-white/95 backdrop-blur-md text-[#1e293b] text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-lg border border-slate-100 animate-bounce">
        Suporte
      </span>
      <button 
        onClick={openWhatsApp}
        className="w-14 h-14 md:w-16 md:h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center text-2xl md:text-3xl shadow-2xl hover:scale-110 active:scale-90 transition-all duration-300"
        aria-label="Suporte WhatsApp"
      >
        <i className="fa-brands fa-whatsapp"></i>
      </button>
    </div>
  );

  if (!currentUser) {
    if (showAuth) {
      return (
        <div className="relative animate-in slide-in-from-right duration-500 overflow-hidden">
           <button 
             onClick={() => setShowAuth(false)}
             className="absolute top-6 left-6 z-[100] w-10 h-10 bg-white shadow-xl rounded-full flex items-center justify-center text-slate-400 hover:text-indigo-600 transition-all border border-slate-100"
           >
             <i className="fa-solid fa-arrow-left"></i>
           </button>
           <AuthScreen onLoginSuccess={setCurrentUser} />
           <WhatsAppButton />
        </div>
      );
    }
    return (
      <>
        <LandingPage onStart={() => setShowAuth(true)} />
        <WhatsAppButton />
      </>
    );
  }

  if (!myProfile) return null;

  const renderHome = () => (
    <div className="space-y-12 animate-in fade-in duration-700 pb-32">
      <section className="text-center pt-10 space-y-4 px-6">
        <div className="inline-block bg-[#4843D9]/10 text-[#4843D9] px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-2">
          IA de Elite • Busca Ativa
        </div>
        <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter leading-[0.9]">
          Radar de <span className="text-[#4843D9]">Fronteiras.</span>
        </h1>
        <p className="text-slate-400 font-medium max-w-lg mx-auto text-base">
          Encontramos oportunidades exclusivas para seu perfil internacional.
        </p>
      </section>

      <section className="relative z-40 px-4">
        <div className="bg-white rounded-[2.5rem] shadow-xl border border-slate-100 p-2 md:p-3 max-w-5xl mx-auto">
          <div className="flex flex-col lg:flex-row items-stretch gap-1">
            <div className="flex-1 flex flex-col justify-center px-6 py-3 hover:bg-slate-50 rounded-2xl transition-all cursor-pointer">
              <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">País Destino</label>
              <select 
                value={selectedCountry} 
                onChange={(e) => { setSelectedCountry(e.target.value); setSelectedUniversity(""); }} 
                className="bg-transparent border-none text-[15px] font-black text-slate-800 outline-none appearance-none w-full cursor-pointer"
              >
                <option value="">Para onde vamos?</option>
                {COUNTRIES.map(c => <option key={c.code} value={c.name}>{c.name}</option>)}
              </select>
            </div>
            <div onClick={() => setIsUniSelectorOpen(true)} className="flex-1 flex flex-col justify-center px-6 py-3 rounded-2xl transition-all hover:bg-slate-50 cursor-pointer">
              <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Instituição</label>
              <div className="flex items-center justify-between">
                <span className="text-[15px] font-black truncate max-w-[150px] text-slate-800">
                  {selectedUniversity || 'Todas as Universidades'}
                </span>
                <i className="fa-solid fa-chevron-down text-[8px] text-slate-300"></i>
              </div>
            </div>
            <div className="lg:w-20 flex items-center justify-center p-2">
               <button onClick={handleSearchTrigger} className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center hover:bg-[#4843D9] transition-all shadow-lg">
                  {isSearching ? <i className="fa-solid fa-circle-notch fa-spin"></i> : <i className="fa-solid fa-magnifying-glass"></i>}
               </button>
            </div>
          </div>
        </div>
      </section>

      <UniversitySelector 
        selectedCountry={selectedCountry} 
        selectedUniversity={selectedUniversity} 
        onSelect={setSelectedUniversity} 
        isOpen={isUniSelectorOpen} 
        onClose={() => setIsUniSelectorOpen(false)} 
      />

      <div ref={resultsRef} className="scroll-mt-8 min-h-[40vh] px-4">
        <div className="max-w-3xl mx-auto space-y-12 pb-20">
          {allResults.map((s, idx) => (
            <ScholarshipCard key={`${s.id}-${idx}`} scholarship={s} onSave={toggleSave} isSaved={isSaved(s)} />
          ))}
          
          {!isSearching && allResults.length === 0 && (
            <div className="py-20 text-center text-slate-300">
               <i className="fa-solid fa-magnifying-glass-location text-4xl mb-4 opacity-20"></i>
               <p className="font-bold text-sm uppercase tracking-widest">Ajuste os filtros para começar</p>
            </div>
          )}

          {isSearching && (
            <div className="py-20 text-center space-y-4">
              <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto animate-bounce shadow-inner">
                <i className="fa-solid fa-microchip"></i>
              </div>
              <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Processando base de dados global...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <Layout currentView={currentView} setView={setCurrentView} profile={myProfile}>
      {currentView === 'home' && renderHome()}
      {currentView === 'flights' && <Flights />}
      {currentView === 'gpi' && <GPIAnalysis />}
      {currentView === 'chat' && <LanguageChat profile={myProfile} onBack={() => setCurrentView('home')} />}
      {currentView === 'dashboard' && (
        <Dashboard 
          profile={myProfile} 
          onUpdateProfile={setMyProfile} 
          savedScholarships={savedItems} 
          onToggleSave={toggleSave} 
        />
      )}
      <WhatsAppButton />
    </Layout>
  );
};

export default App;
