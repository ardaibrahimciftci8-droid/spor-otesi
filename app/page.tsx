"use client";

import React, { useState, useEffect } from 'react';
import { Facebook, Twitter, Instagram, Youtube, Calendar, User, ArrowRight, Menu, X, Activity, Flame, MessageCircle, PlayCircle, Lock, PlusCircle, LogOut, BrainCircuit, Sparkles, Dumbbell, Utensils, ChefHat, Heart, Wallet, Search, MapPin, Tv, Youtube as YoutubeIcon, AlignCenterVertical as VolleyballIcon, Disc as TennisIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore, collection, addDoc, getDocs, serverTimestamp, query, orderBy, limit } from "firebase/firestore";
import { getAuth, signInWithPopup, GoogleAuthProvider, onAuthStateChanged, signOut } from "firebase/auth";

// --- 1. AYARLAR (CONFIG) ---

const firebaseConfig = {
  apiKey: "AIzaSyBzqEYs6V5oM2RLi1vOorMwgKDoOvqMmnI", 
  authDomain: "sporotesi-a4ee9.firebaseapp.com",
  projectId: "sporotesi-a4ee9",
  storageBucket: "sporotesi-a4ee9.firebasestorage.app",
  messagingSenderId: "715719411524",
  appId: "1:715719411524:web:ead6e98b58bf6c27bff911"
};

// NOT: Artık API Anahtarına gerek yok! (Pollinations AI kullanıyoruz)

let app, auth, db, googleProvider;
try {
    app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
    auth = getAuth(app);
    db = getFirestore(app);
    googleProvider = new GoogleAuthProvider();
} catch (e) {
    console.error("Firebase başlatma hatası:", e);
}

const TURKEY_CITIES = [
  "Adana", "Adıyaman", "Afyonkarahisar", "Ağrı", "Amasya", "Ankara", "Antalya", "Artvin", "Aydın", "Balıkesir", "Bilecik", "Bingöl", "Bitlis", "Bolu", "Burdur", "Bursa", "Çanakkale", "Çankırı", "Çorum", "Denizli", "Diyarbakır", "Edirne", "Elazığ", "Erzincan", "Erzurum", "Eskişehir", "Gaziantep", "Giresun", "Gümüşhane", "Hakkari", "Hatay", "Isparta", "Mersin", "İstanbul", "İzmir", "Kars", "Kastamonu", "Kayseri", "Kırklareli", "Kırşehir", "Kocaeli", "Konya", "Kütahya", "Malatya", "Manisa", "Kahramanmaraş", "Mardin", "Muğla", "Muş", "Nevşehir", "Niğde", "Ordu", "Rize", "Sakarya", "Samsun", "Siirt", "Sinop", "Sivas", "Tekirdağ", "Tokat", "Trabzon", "Tunceli", "Şanlıurfa", "Uşak", "Van", "Yozgat", "Zonguldak", "Aksaray", "Bayburt", "Karaman", "Kırıkkale", "Batman", "Şırnak", "Bartın", "Ardahan", "Iğdır", "Yalova", "Karabük", "Kilis", "Osmaniye", "Düzce"
];

const DEMO_MATCHES = [
    { id: 'd1', sporDali: 'Futbol', takim1: 'Galatasaray', takim2: 'Fenerbahçe', tarih: 'Bu Hafta - 20:00' },
    { id: 'd2', sporDali: 'Futbol', takim1: 'Beşiktaş', takim2: 'Trabzonspor', tarih: 'Bu Hafta - 19:00' },
    { id: 'd3', sporDali: 'Basketbol', takim1: 'Anadolu Efes', takim2: 'Real Madrid', tarih: 'Perşembe - 21:00' },
    { id: 'd4', sporDali: 'Basketbol', takim1: 'Fenerbahçe Beko', takim2: 'Barcelona', tarih: 'Cuma - 20:45' },
    { id: 'd5', sporDali: 'Voleybol', takim1: 'Eczacıbaşı', takim2: 'VakıfBank', tarih: 'Cumartesi - 17:00' },
    { id: 'd6', sporDali: 'Voleybol', takim1: 'Fenerbahçe Opet', takim2: 'THY', tarih: 'Pazar - 15:00' },
    { id: 'd7', sporDali: 'Tenis', takim1: 'C. Alcaraz', takim2: 'N. Djokovic', tarih: 'Final Maçı - 16:00' },
];

// --- 2. YARDIMCI FONKSİYON (ANAHTARSIZ & ÜCRETSİZ AI) ---
// Google API hatasından kurtulmak için Pollinations AI servisine geçtik.
async function askGemini(prompt) {
  try {
    console.log("AI İsteği Gönderiliyor (No-Key System)...");

    // Pollinations AI: Ücretsiz, Anahtarsız GPT-4o / OpenAI Proxy
    const response = await fetch('https://text.pollinations.ai/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messages: [
          { role: 'system', content: 'Sen profesyonel bir spor, sağlık ve beslenme asistanısın. Türkçe cevap ver.' },
          { role: 'user', content: prompt }
        ],
        model: 'openai', // Arka planda en iyi modeli kullanır
        seed: 42 // Tutarlı cevaplar için
      }),
    });

    if (!response.ok) {
      throw new Error(`AI Servis Hatası: ${response.status}`);
    }

    // Bu servis cevabı direkt text olarak döner
    const text = await response.text();
    
    if (!text) throw new Error("Boş cevap alındı.");
    
    return text;

  } catch (error) {
    console.error("AI Bağlantı Hatası:", error);
    return `⚠️ Bağlantı hatası oluştu. Lütfen internetinizi kontrol edin. (Hata: ${error.message})`;
  }
}

// --- 3. SAYFALAR ---

const YogaPage = ({ setPage }) => {
    const [hedef, setHedef] = useState("stres_azaltma");
    const [sure, setSure] = useState("15");
    const [program, setProgram] = useState("");
    const [loading, setLoading] = useState(false);

    const programOlustur = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const prompt = `Bir yoga eğitmeni gibi davran. Hedefim: ${hedef}. Süre: ${sure} dakika. Bana uygun, adım adım bir yoga veya meditasyon akışı hazırla. Başlangıç seviyesine uygun olsun. Türkçe yaz.`;
            const res = await askGemini(prompt);
            setProgram(res);
        } catch (e) { setProgram("Hata oluştu: " + e.message); } finally { setLoading(false); }
    };

    return (
        <div className="min-h-screen bg-transparent p-6 flex flex-col items-center justify-center relative">
            <button onClick={() => setPage('home')} className="absolute top-6 left-6 bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 font-bold transition z-20">← Ana Sayfa</button>
            <div className="bg-gray-900/90 p-8 rounded-2xl border border-teal-500/30 w-full max-w-2xl mt-12 relative z-10 backdrop-blur-sm">
                <h1 className="text-3xl font-bold text-teal-400 mb-6 text-center flex gap-2 justify-center items-center"><Sparkles/> AI Yoga & Meditasyon</h1>
                <form onSubmit={programOlustur} className="space-y-6">
                    <div>
                        <label className="block text-sm text-gray-400 mb-2">Hedefiniz Nedir?</label>
                        <select value={hedef} onChange={e=>setHedef(e.target.value)} className="w-full p-4 rounded-xl bg-gray-800 border border-gray-600 text-white outline-none focus:border-teal-500">
                            <option value="stres_azaltma">Stres Azaltma & Rahatlama</option>
                            <option value="esneklik">Esneklik Kazanma</option>
                            <option value="odaklanma">Zihin Netliği & Odaklanma</option>
                            <option value="uyku">Daha İyi Uyku</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm text-gray-400 mb-2">Süre (Dakika)</label>
                        <select value={sure} onChange={e=>setSure(e.target.value)} className="w-full p-4 rounded-xl bg-gray-700 border border-gray-600 text-white outline-none focus:border-teal-500">
                            <option value="10">10 Dakika (Kısa)</option>
                            <option value="15">15 Dakika (Orta)</option>
                            <option value="30">30 Dakika (Uzun)</option>
                        </select>
                    </div>
                    <button disabled={loading} className="w-full bg-teal-500 hover:bg-teal-400 text-black font-bold py-4 rounded-xl transition disabled:opacity-50">
                        {loading ? "Akış Hazırlanıyor..." : "Huzurlu Akışı Başlat"}
                    </button>
                </form>
                {program && <div className="mt-8 p-6 bg-black/50 rounded-xl border border-teal-500/20 prose prose-invert max-w-none whitespace-pre-line text-gray-300">{program}</div>}
            </div>
        </div>
    );
};

const EgzersizPage = ({ user, setPage }) => {
  const [aiForm, setAiForm] = useState({ yas: "", kilo: "", hedef: "kilo_verme" });
  const [aiProgram, setAiProgram] = useState("");
  const [loading, setLoading] = useState(false);

  const aiOlustur = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
        const prompt = `Ben ${aiForm.yas} yaşındayım, ${aiForm.kilo} kg ağırlığındayım. Hedefim: ${aiForm.hedef}. Bana özel, uygulanabilir bir haftalık egzersiz programı hazırla. Türkçe ve motive edici bir dille yaz.`;
        const res = await askGemini(prompt);
        setAiProgram(res);
    } catch(e) { setAiProgram("Hata: " + e.message); } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-transparent p-6 flex flex-col items-center justify-center relative">
        <button onClick={() => setPage('home')} className="absolute top-6 left-6 bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 font-bold transition z-20">← Ana Sayfa</button>
        <div className="bg-gray-900/90 p-8 rounded-2xl border border-yellow-500/30 w-full max-w-2xl mt-12 relative z-10 backdrop-blur-sm">
            <h1 className="text-3xl font-bold text-yellow-500 mb-6 text-center flex gap-2 justify-center items-center"><Dumbbell/> AI Kişisel Antrenör</h1>
            <form onSubmit={aiOlustur} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                    <div><label className="block text-sm text-gray-400 mb-2">Yaş</label><input type="number" value={aiForm.yas} onChange={e=>setAiForm({...aiForm, yas:e.target.value})} className="w-full p-4 rounded-xl bg-gray-800 border border-gray-700 text-white focus:border-yellow-500 outline-none" required/></div>
                    <div><label className="block text-sm text-gray-400 mb-2">Kilo (kg)</label><input type="number" value={aiForm.kilo} onChange={e=>setAiForm({...aiForm, kilo:e.target.value})} className="w-full p-4 rounded-xl bg-gray-800 border border-gray-700 text-white focus:border-yellow-500 outline-none" required/></div>
                </div>
                <div>
                    <label className="block text-sm text-gray-400 mb-2">Hedef</label>
                    <select value={aiForm.hedef} onChange={e=>setAiForm({...aiForm, hedef:e.target.value})} className="w-full p-4 rounded-xl bg-gray-800 border border-gray-700 text-white focus:border-yellow-500 outline-none">
                        <option value="kilo_verme">Kilo Vermek & Yağ Yakmak</option>
                        <option value="kas_yapma">Kas Kütlesi Kazanmak</option>
                        <option value="kondisyon">Kondisyon & Dayanıklılık</option>
                    </select>
                </div>
                <button disabled={loading} className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-4 rounded-xl transition disabled:opacity-50">
                    {loading ? "Program Hesaplanıyor..." : "Programı Oluştur"}
                </button>
            </form>
            {aiProgram && <div className="mt-8 p-6 bg-black/50 rounded-xl border border-yellow-500/20 prose prose-invert max-w-none whitespace-pre-line text-gray-300 max-h-[500px] overflow-y-auto">{aiProgram}</div>}
        </div>
    </div>
  );
};

const KaloriPage = ({ setPage }) => {
    const [activeTab, setActiveTab] = useState("hesapla");
    const [val, setVal] = useState({ kilo: "", boy: "", yas: "", cinsiyet: "erkek", aktivite: "1.2" });
    const [bmrResult, setBmrResult] = useState(null);
    const [mealInput, setMealInput] = useState("");
    const [mealAnalysis, setMealAnalysis] = useState("");
    const [loading, setLoading] = useState(false);

    const hesaplaBMR = (e) => {
        e.preventDefault();
        let bmr = 0;
        if (val.cinsiyet === "erkek") {
            bmr = (10 * Number(val.kilo)) + (6.25 * Number(val.boy)) - (5 * Number(val.yas)) + 5;
        } else {
            bmr = (10 * Number(val.kilo)) + (6.25 * Number(val.boy)) - (5 * Number(val.yas)) - 161;
        }
        const total = Math.round(bmr * Number(val.aktivite));
        setBmrResult(total);
    };

    const analizEt = async (e) => {
        e.preventDefault();
        if (!mealInput) return;
        setLoading(true);
        try {
            const prompt = `Bir diyetisyen gibi davran. Şu öğünü analiz et: "${mealInput}". 
            Şu formatta yanıt ver:
            1. Toplam Kalori: [Sayı] kcal
            2. Makro Besinler: Protein: [g], Karbonhidrat: [g], Yağ: [g]
            3. Kısa ve net bir sağlık yorumu (1 cümle).
            Türkçe yaz.`;
            
            const res = await askGemini(prompt);
            setMealAnalysis(res);
        } catch (e) { setMealAnalysis("Analiz yapılamadı, lütfen tekrar deneyin."); } finally { setLoading(false); }
    };

    return (
        <div className="min-h-screen bg-transparent p-6 flex flex-col items-center relative">
            <button onClick={() => setPage('home')} className="absolute top-6 left-6 bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 font-bold transition z-20">← Ana Sayfa</button>
            
            <div className="max-w-3xl w-full mt-12 relative z-10">
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-bold text-orange-500 mb-4 flex justify-center items-center gap-3"><Flame size={40}/> AI Beslenme Uzmanı</h1>
                    <p className="text-gray-400">Günlük ihtiyacını hesapla veya yediğin yemeğin fotoğrafını çeker gibi anlat, yapay zeka analiz etsin.</p>
                </div>

                <div className="flex justify-center gap-4 mb-8">
                    <button 
                        onClick={() => setActiveTab("hesapla")}
                        className={`px-6 py-3 rounded-full font-bold transition ${activeTab === "hesapla" ? "bg-orange-500 text-black" : "bg-gray-800 text-gray-400"}`}
                    >
                        İhtiyaç Hesapla
                    </button>
                    <button 
                        onClick={() => setActiveTab("analiz")}
                        className={`px-6 py-3 rounded-full font-bold transition flex items-center gap-2 ${activeTab === "analiz" ? "bg-orange-500 text-black" : "bg-gray-800 text-gray-400"}`}
                    >
                        <Utensils size={18}/> Yediğimi Analiz Et
                    </button>
                </div>

                <div className="bg-gray-900/90 p-8 rounded-3xl border border-orange-500/20 backdrop-blur-sm">
                    {activeTab === "hesapla" ? (
                        <form onSubmit={hesaplaBMR} className="space-y-6">
                            <div className="grid grid-cols-2 gap-4">
                                <div><label className="block text-sm text-gray-400 mb-2">Kilo (kg)</label><input type="number" value={val.kilo} onChange={e=>setVal({...val, kilo:e.target.value})} className="w-full p-4 bg-gray-800 rounded-xl text-white outline-none focus:border-orange-500 border border-transparent" required/></div>
                                <div><label className="block text-sm text-gray-400 mb-2">Boy (cm)</label><input type="number" value={val.boy} onChange={e=>setVal({...val, boy:e.target.value})} className="w-full p-4 bg-gray-800 rounded-xl text-white outline-none focus:border-orange-500 border border-transparent" required/></div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div><label className="block text-sm text-gray-400 mb-2">Yaş</label><input type="number" value={val.yas} onChange={e=>setVal({...val, yas:e.target.value})} className="w-full p-4 bg-gray-800 rounded-xl text-white outline-none focus:border-orange-500 border border-transparent" required/></div>
                                <div>
                                    <label className="block text-sm text-gray-400 mb-2">Cinsiyet</label>
                                    <select value={val.cinsiyet} onChange={e=>setVal({...val, cinsiyet:e.target.value})} className="w-full p-4 bg-gray-800 rounded-xl text-white outline-none">
                                        <option value="erkek">Erkek</option>
                                        <option value="kadin">Kadın</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">Aktivite Seviyesi</label>
                                <select value={val.aktivite} onChange={e=>setVal({...val, aktivite:e.target.value})} className="w-full p-4 bg-gray-800 rounded-xl text-white outline-none">
                                    <option value="1.2">Hareketsiz (Masa başı)</option>
                                    <option value="1.375">Az Hareketli (Haftada 1-3 gün spor)</option>
                                    <option value="1.55">Orta Hareketli (Haftada 3-5 gün spor)</option>
                                    <option value="1.725">Çok Hareketli (Haftada 6-7 gün spor)</option>
                                </select>
                            </div>
                            <button className="w-full bg-orange-500 hover:bg-orange-400 text-black font-bold py-4 rounded-xl transition">HESAPLA</button>
                            
                            {bmrResult && (
                                <div className="mt-6 text-center bg-gray-800 p-6 rounded-xl border border-orange-500/30">
                                    <p className="text-gray-400 mb-2">Günlük Kalori İhtiyacın</p>
                                    <p className="text-4xl font-black text-orange-500">{bmrResult} <span className="text-lg text-white">kcal</span></p>
                                </div>
                            )}
                        </form>
                    ) : (
                        <div className="space-y-6">
                            <textarea 
                                value={mealInput}
                                onChange={(e) => setMealInput(e.target.value)}
                                placeholder="Örn: Sabah 2 yumurta, 5 zeytin, 1 dilim peynir ve domates yedim. Yanında şekersiz çay içtim."
                                className="w-full h-32 p-4 bg-gray-800 rounded-xl text-white outline-none focus:border-orange-500 border border-transparent resize-none"
                            ></textarea>
                            <button onClick={analizEt} disabled={loading} className="w-full bg-orange-500 hover:bg-orange-400 text-black font-bold py-4 rounded-xl transition disabled:opacity-50 flex justify-center gap-2">
                                {loading ? "Hesaplanıyor..." : <><ChefHat size={20}/> Kalorileri Hesapla</>}
                            </button>
                            {mealAnalysis && (
                                <div className="mt-6 p-6 bg-gray-800 rounded-xl border border-orange-500/30 prose prose-invert max-w-none whitespace-pre-line text-gray-300">
                                    {mealAnalysis}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const TribunPage = ({ setPage }) => {
    const [selectedSport, setSelectedSport] = useState('Futbol');
    const filteredMatches = DEMO_MATCHES.filter(match => match.sporDali === selectedSport);
    const sports = [{ name: 'Futbol', icon: <Activity size={18}/> }, { name: 'Basketbol', icon: <Dumbbell size={18}/> }, { name: 'Voleybol', icon: <VolleyballIcon size={18}/> }, { name: 'Tenis', icon: <TennisIcon size={18}/> }];

    return (
        <div className="min-h-screen bg-transparent text-white p-6 relative">
            <button onClick={() => setPage('home')} className="absolute top-6 left-6 bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 font-bold transition z-20">← Ana Sayfa</button>
            <div className="max-w-4xl mx-auto pt-16 relative z-10">
                <h1 className="text-4xl font-bold text-white mb-2 text-center">Tribün <span className="text-yellow-500">Sohbetleri</span></h1>
                <p className="text-gray-400 text-center mb-8">Bu haftanın maçlarını seç ve taraftarlarla sohbete başla.</p>
                <div className="flex flex-wrap justify-center gap-4 mb-8">
                    {sports.map(sport => (
                        <button key={sport.name} onClick={() => setSelectedSport(sport.name)} className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all ${selectedSport === sport.name ? 'bg-yellow-500 text-black shadow-lg shadow-yellow-500/20 scale-105' : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'}`}>{sport.icon} {sport.name}</button>
                    ))}
                </div>
                <div className="grid gap-4">
                    {filteredMatches.map(m => (
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} key={m.id} className="bg-gray-900/80 border border-gray-700 p-6 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-4 group hover:border-yellow-500/50 transition-all">
                            <div className="flex items-center gap-4 flex-1">
                                <div className="bg-gray-800 p-3 rounded-xl text-yellow-500">{sports.find(s => s.name === m.sporDali)?.icon}</div>
                                <div><span className="text-sm text-yellow-500 font-medium block mb-1">{m.sporDali} - {m.tarih}</span><h3 className="text-xl md:text-2xl font-bold">{m.takim1} <span className="text-gray-500 mx-2">VS</span> {m.takim2}</h3></div>
                            </div>
                            <button className="bg-yellow-500 hover:bg-yellow-400 text-black px-6 py-3 rounded-xl font-bold transition flex items-center gap-2 whitespace-nowrap shadow-md shadow-yellow-500/10 group-hover:shadow-yellow-500/30"><MessageCircle size={18}/> Sohbete Katıl</button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const VideoPage = ({ setPage }) => {
    const [searchTerm, setSearchTerm] = useState("");
    const [suggestions, setSuggestions] = useState([]);
    const [loading, setLoading] = useState(false);

    const getSuggestions = async (e) => {
        e.preventDefault();
        if(!searchTerm) return;
        setLoading(true);
        setSuggestions([]);
        try {
            const prompt = `Bir spor video asistanı gibi davran. Kullanıcı şu konuda video izlemek istiyor: "${searchTerm}". Kullanıcının YouTube'da aratıp bulabileceği, en faydalı ve eğitici 5 farklı video başlığı veya arama terimi öner. Cevabı sadece maddeler halinde ver (örn: - Basketbol temel duruş teknikleri). Başka açıklama yapma. Türkçe olsun.`;
            const res = await askGemini(prompt);
            const cleanList = res.split('\n').filter(line => line.trim().startsWith('-')).map(line => line.replace('-', '').trim());
            setSuggestions(cleanList);
        } catch (e) { console.error(e); setSuggestions(["Hata oluştu. Lütfen tekrar deneyin."]); } finally { setLoading(false); }
    };

    return (
        <div className="min-h-screen bg-transparent text-white p-6 flex flex-col items-center relative">
            <button onClick={() => setPage('home')} className="absolute top-6 left-6 bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 font-bold transition z-20">← Ana Sayfa</button>
            <div className="max-w-3xl w-full mt-12 relative z-10">
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-bold text-white mb-4">AI <span className="text-purple-500">Video Asistanı</span></h1>
                    <p className="text-gray-400">Hangi konuda gelişmek istiyorsun? Yapay zeka sana en iyi video önerilerini sunsun.</p>
                </div>
                <form onSubmit={getSuggestions} className="relative max-w-2xl mx-auto mb-12">
                    <input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Örn: Basketbol şut teknikleri, Evde karın egzersizi..." className="w-full bg-gray-900/80 border-2 border-purple-500/30 rounded-full py-4 pl-6 pr-36 text-white focus:border-purple-500 outline-none transition text-lg"/>
                    <button disabled={loading} className="absolute right-2 top-2 bottom-2 bg-purple-600 hover:bg-purple-500 text-white px-8 rounded-full font-bold transition disabled:opacity-50 flex items-center gap-2">{loading ? "Aranıyor..." : <><Search size={18}/> Videoları Bul</>}</button>
                </form>
                <div className="space-y-4">
                    {suggestions.map((suggestion, index) => (
                        <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{delay: index*0.1}} key={index} className="bg-gray-900/80 border border-gray-800 p-6 rounded-2xl flex justify-between items-center gap-4 group hover:border-purple-500/50 transition-all">
                           <div className="flex items-center gap-4"><div className="bg-purple-900/50 p-3 rounded-full text-purple-400"><PlayCircle size={24}/></div><h3 className="text-lg font-medium group-hover:text-purple-300 transition">{suggestion}</h3></div>
                           <a href={`https://www.youtube.com/results?search_query=${encodeURIComponent(suggestion)}`} target="_blank" rel="noopener noreferrer" className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl text-sm font-bold transition flex items-center gap-2 whitespace-nowrap"><YoutubeIcon size={16}/> YouTube'da İzle</a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const HomePage = ({ setPage, user, onLogout }) => {
  return (
    <div className="flex flex-col min-h-screen bg-transparent relative overflow-hidden">
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-800/50 via-black/50 to-black/50 py-32 text-center z-10">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-30 mix-blend-overlay"></div>
        
        {/* GİRİŞ / ÇIKIŞ BUTONLARI */}
        <div className="absolute top-6 right-6 z-50">
            {user ? (
                <div className="flex items-center gap-4">
                    <span className="text-gray-400 text-sm hidden sm:block">Hoşgeldin {user.displayName}</span>
                    <button onClick={onLogout} className="bg-red-600/20 text-red-500 px-4 py-2 rounded-full hover:bg-red-600 hover:text-white transition text-sm font-bold flex items-center gap-2"><LogOut size={16}/> Çıkış</button>
                </div>
            ) : (
                <button onClick={() => setPage('giris')} className="bg-white/10 text-white px-6 py-2 rounded-full hover:bg-white/20 transition text-sm font-bold border border-white/10">Giriş Yap</button>
            )}
        </div>

        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="text-6xl md:text-8xl font-black font-montserrat mb-8 leading-tight tracking-tight">SINIRLARINI <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-600">YENİDEN ÇİZ.</span></motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4 }} className="text-xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">AI analizleri, kişiselleştirilmiş antrenmanlar ve canlı tribün heyecanı tek bir platformda.</motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.6 }} className="flex flex-col sm:flex-row gap-5 justify-center mb-16">
            <button onClick={() => setPage('analizler')} className="group relative overflow-hidden inline-flex items-center justify-center px-10 py-5 bg-yellow-500 text-black font-bold rounded-2xl hover:scale-105 transition-all duration-300 shadow-xl shadow-yellow-500/20"><span className="relative z-10 flex items-center gap-2 text-lg"><BrainCircuit size={24} /> Hemen Analiz Et</span><div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div></button>
            <button onClick={() => setPage('tribun')} className="inline-flex items-center justify-center px-10 py-5 bg-white/5 border-2 border-white/10 text-white font-bold rounded-2xl hover:bg-white/10 hover:border-white/30 transition-all duration-300 text-lg"><MessageCircle size={24} className="mr-3 text-gray-400" /> Tribüne Git</button>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
              <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="bg-gray-800/50 border border-yellow-500/20 p-8 rounded-3xl relative overflow-hidden group hover:border-yellow-500/50 transition-all">
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <Dumbbell size={48} className="text-yellow-500 mb-6" />
                  <h2 className="text-2xl font-bold text-white mb-4">Egzersiz Takibi</h2>
                  <p className="text-gray-400 mb-6 text-sm">Sana özel AI antrenman programları.</p>
                  <button onClick={() => setPage('egzersiz')} className="bg-yellow-500 hover:bg-yellow-400 text-black px-6 py-3 rounded-xl font-bold transition flex items-center gap-2 shadow-lg shadow-yellow-500/10 relative z-10 text-sm">Program Oluştur <ArrowRight size={16}/></button>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }} className="bg-gray-800/50 border border-teal-500/20 p-8 rounded-3xl relative overflow-hidden group hover:border-teal-500/50 transition-all">
                  <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <Sparkles size={48} className="text-teal-500 mb-6" />
                  <h2 className="text-2xl font-bold text-white mb-4">Yoga & Meditasyon</h2>
                  <p className="text-gray-400 mb-6 text-sm">Zihnini ve bedenini rahatlat.</p>
                  <button onClick={() => setPage('yoga')} className="bg-teal-500 hover:bg-teal-400 text-black px-6 py-3 rounded-xl font-bold transition flex items-center gap-2 shadow-lg shadow-teal-500/10 relative z-10 text-sm">Huzuru Bul <ArrowRight size={16}/></button>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="bg-gray-800/50 border border-orange-500/20 p-8 rounded-3xl relative overflow-hidden group hover:border-orange-500/50 transition-all">
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <Flame size={48} className="text-orange-500 mb-6" />
                  <h2 className="text-2xl font-bold text-white mb-4">AI Beslenme</h2>
                  <p className="text-gray-400 mb-6 text-sm">Yediklerini analiz et, kalorilerini takip et.</p>
                  <button onClick={() => setPage('kalori')} className="bg-orange-500 hover:bg-orange-400 text-black px-6 py-3 rounded-xl font-bold transition flex items-center gap-2 shadow-lg shadow-orange-500/10 relative z-10 text-sm">Kalori Hesapla <ArrowRight size={16}/></button>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="bg-gray-800/50 border border-purple-500/20 p-8 rounded-3xl relative overflow-hidden group hover:border-purple-500/50 transition-all">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <Tv size={48} className="text-purple-500 mb-6" />
                  <h2 className="text-2xl font-bold text-white mb-4">Video Kütüphanesi</h2>
                  <p className="text-gray-400 mb-6 text-sm">En iyi spor videolarını keşfet.</p>
                  <button onClick={() => setPage('videolar')} className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-3 rounded-xl font-bold transition flex items-center gap-2 shadow-lg shadow-purple-500/10 relative z-10 text-sm">Videoları Bul <ArrowRight size={16}/></button>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="bg-gray-800/50 border border-red-500/20 p-8 rounded-3xl relative overflow-hidden group hover:border-red-500/50 transition-all md:col-span-2 lg:col-span-2">
                  <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <Heart size={48} className="text-red-500 mb-6" />
                  <h2 className="text-3xl font-bold text-white mb-4">Geleceğe Destek Ol</h2>
                  <p className="text-gray-400 mb-6 text-sm">Türkiye'nin dört bir yanındaki sporculara umut olmak için bağış yap.</p>
                  <button onClick={() => setPage('bagis')} className="bg-red-600 hover:bg-red-500 text-white px-6 py-3 rounded-xl font-bold transition flex items-center gap-2 shadow-lg shadow-red-500/10 relative z-10 text-sm">Bağış Yap <ArrowRight size={16}/></button>
              </motion.div>
          </div>

        </div>
      </section>
    </div>
  );
};

const AnalizPage = ({ setPage }) => {
  const [takim1, setTakim1] = useState("");
  const [takim2, setTakim2] = useState("");
  const [analiz, setAnaliz] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if(!takim1 || !takim2) return;
    setLoading(true); setAnaliz("");

    try {
      const prompt = `Futbol analisti gibi davran. ${takim1} ve ${takim2} maçı için taktiksel analiz, güçlü/zayıf yönler ve skor tahmini yap. Türkçe ve markdown formatında yaz.`;
      const text = await askGemini(prompt);
      setAnaliz(text);
    } catch (error) {
      setAnaliz(`⚠️ Hata: ${error.message}`);
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gray-900 p-4 flex flex-col items-center relative">
      <button onClick={() => setPage('home')} className="absolute top-6 left-6 bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 font-bold transition">← Ana Sayfa</button>
      <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 w-full max-w-2xl shadow-2xl mt-12">
        <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-purple-900/50 mb-4 border border-purple-500/30"><Sparkles size={32} className="text-purple-400" /></div>
            <h1 className="text-3xl font-bold text-white">AI Maç Analisti</h1>
        </div>
        <form onSubmit={handleAnalyze} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <input type="text" value={takim1} onChange={e=>setTakim1(e.target.value)} placeholder="Ev Sahibi" className="p-4 rounded-xl bg-gray-700/50 border border-gray-600 text-white outline-none focus:border-purple-500" required />
            <input type="text" value={takim2} onChange={e=>setTakim2(e.target.value)} placeholder="Deplasman" className="p-4 rounded-xl bg-gray-700/50 border border-gray-600 text-white outline-none focus:border-purple-500" required />
          </div>
          <button disabled={loading} className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-4 rounded-xl transition disabled:opacity-50 flex justify-center gap-2">
            {loading ? 'Analiz Ediliyor...' : <><BrainCircuit/> Analiz Et</>}
          </button>
        </form>
        {analiz && <div className="mt-8 p-6 bg-gray-900/80 rounded-xl border border-purple-500/30 prose prose-invert max-w-none whitespace-pre-line text-gray-300">{analiz}</div>}
      </div>
    </div>
  );
};

const BagisPage = ({ user, setPage }) => {
    const [search, setSearch] = useState("");
    const [selectedCity, setSelectedCity] = useState(null);
    const [amount, setAmount] = useState("");
    const [loading, setLoading] = useState(false);
    const [msg, setMsg] = useState("");
   
    const filteredCities = TURKEY_CITIES.filter(city => city.toLowerCase().includes(search.toLowerCase()));
   
    const handleDonate = async (e) => {
      e.preventDefault();
      if (!user) { alert("Bağış yapmak için lütfen giriş yapın."); setPage("giris"); return; }
      setLoading(true);
      try {
          await addDoc(collection(db, "bagislar"), { sehir: selectedCity, miktar: Number(amount), userId: user.uid, kullaniciAdi: user.displayName, tarih: serverTimestamp() });
          setMsg(`Teşekkürler! ${selectedCity} için ${amount} TL bağış alındı.`);
          setTimeout(() => { setSelectedCity(null); setAmount(""); setMsg(""); }, 3000);
      } catch (error) { console.error(error); setMsg("Bir hata oluştu."); } finally { setLoading(false); }
    };
   
    return (
      <div className="min-h-screen bg-gray-900 text-white p-6 relative">
          <button onClick={() => setPage('home')} className="absolute top-6 left-6 bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 font-bold transition">← Ana Sayfa</button>
          <div className="max-w-6xl mx-auto mt-12">
              <div className="text-center mb-12">
                  <h1 className="text-4xl font-bold text-white mb-4">Spor Geleceğimize <span className="text-red-500">Destek Ol</span></h1>
                  <p className="text-gray-400 max-w-2xl mx-auto">Seçtiğiniz ildeki spor altyapısının gelişmesi için yapacağınız her bağış, geleceğin şampiyonlarına bir umut ışığı olacaktır.</p>
              </div>
              <div className="relative max-w-md mx-auto mb-8">
                  <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
                  <input type="text" placeholder="Şehir Ara..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-full py-3 pl-12 pr-4 text-white focus:border-red-500 outline-none transition" />
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 h-96 overflow-y-auto pr-2">
                  {filteredCities.map((city) => (
                      <button key={city} onClick={() => setSelectedCity(city)} className="bg-gray-800 hover:bg-red-500 hover:text-white border border-gray-700 rounded-xl p-4 transition-all duration-300 flex flex-col items-center gap-2 group">
                          <MapPin size={24} className="text-red-500 group-hover:text-white" />
                          <span className="font-bold">{city}</span>
                      </button>
                  ))}
              </div>
              <AnimatePresence>
                  {selectedCity && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
                          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="bg-gray-800 p-8 rounded-2xl border border-red-500 w-full max-w-md relative">
                              <button onClick={() => setSelectedCity(null)} className="absolute top-4 right-4 text-gray-400 hover:text-white"><X size={24}/></button>
                              <div className="text-center mb-6">
                                  <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4 text-red-500"><Heart size={32} fill="currentColor" /></div>
                                  <h2 className="text-2xl font-bold">{selectedCity}</h2>
                                  <p className="text-sm text-gray-400">Spor Fonuna Destek</p>
                              </div>
                              {!msg ? (
                                  <form onSubmit={handleDonate} className="space-y-4">
                                      <div>
                                          <label className="block text-sm text-gray-400 mb-2">Bağış Miktarı (TL)</label>
                                          <div className="relative">
                                              <Wallet className="absolute left-4 top-3.5 text-gray-400" size={20} />
                                              <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full bg-gray-900 border border-gray-700 rounded-xl py-3 pl-12 pr-4 text-white focus:border-red-500 outline-none font-bold text-lg" placeholder="0.00" required min="1" />
                                          </div>
                                      </div>
                                      <button disabled={loading} className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-4 rounded-xl transition">{loading ? "İşleniyor..." : "Bağışı Tamamla"}</button>
                                  </form>
                              ) : (
                                  <div className="text-center py-8"><div className="text-green-500 text-5xl mb-4">✓</div><p className="text-xl font-bold text-white">{msg}</p></div>
                              )}
                          </motion.div>
                      </motion.div>
                  )}
              </AnimatePresence>
          </div>
      </div>
    );
  };

const GirisPage = ({ onLogin, setPage }) => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-black relative">
    <button onClick={() => setPage('home')} className="absolute top-6 left-6 bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 font-bold transition">← Ana Sayfa</button>
    <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800 text-center">
      <h1 className="text-3xl font-bold text-white mb-4">Giriş Yap</h1>
      <button onClick={onLogin} className="bg-white text-gray-900 font-bold py-3 px-6 rounded-xl hover:bg-gray-200 transition flex items-center gap-2 mx-auto">
        <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="currentColor" d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27c3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.64 2 12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c5.19 0 9.49-3.73 9.49-10c0-1.09-.1-1.88-.1-1.88z"/></svg>
        Google ile Devam Et
      </button>
    </div>
  </div>
);

const AdminPage = ({ user, setPage }) => {
  const [form, setForm] = useState({ takim1: "", takim2: "", tarih: "", sporDali: "Futbol" });
  const [msg, setMsg] = useState("");

  if (!user) return <div className="min-h-screen flex flex-col items-center justify-center text-white"><button onClick={() => setPage('home')} className="mb-4 text-gray-400 hover:text-white">← Ana Sayfa</button>Yetkisiz Erişim</div>;

  const ekle = async (e) => {
    e.preventDefault();
    try {
        await addDoc(collection(db, "maclar"), { ...form, olusturulmaTarihi: serverTimestamp() });
        setMsg("✅ Eklendi!"); setForm({ ...form, takim1: "", takim2: "", tarih: "" });
    } catch(e) { setMsg("Hata!"); }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8 flex justify-center relative">
        <button onClick={() => setPage('home')} className="absolute top-6 left-6 bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 font-bold transition">← Ana Sayfa</button>
        <div className="w-full max-w-2xl bg-gray-800 p-8 rounded-xl border border-gray-700 mt-12">
            <h2 className="text-2xl font-bold mb-6 flex gap-2 items-center text-yellow-500"><Lock/> Yönetim Paneli</h2>
            <form onSubmit={ekle} className="space-y-4">
                <select value={form.sporDali} onChange={e=>setForm({...form, sporDali:e.target.value})} className="w-full p-3 rounded bg-gray-700 text-white outline-none">
                    <option>Futbol</option><option>Basketbol</option><option>Voleybol</option>
                </select>
                <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="Ev Sahibi" value={form.takim1} onChange={e=>setForm({...form, takim1:e.target.value})} className="p-3 rounded bg-gray-700 text-white outline-none" required/>
                    <input type="text" placeholder="Deplasman" value={form.takim2} onChange={e=>setForm({...form, takim2:e.target.value})} className="p-3 rounded bg-gray-700 text-white outline-none" required/>
                </div>
                <input type="text" placeholder="Tarih" value={form.tarih} onChange={e=>setForm({...form, tarih:e.target.value})} className="w-full p-3 rounded bg-gray-700 text-white outline-none" required/>
                <button className="w-full bg-yellow-500 text-black font-bold py-3 rounded hover:bg-yellow-400 flex justify-center gap-2"><PlusCircle/> Kaydet</button>
                {msg && <p className="text-center text-green-400 mt-2">{msg}</p>}
            </form>
        </div>
    </div>
  );
};

const Footer = () => (
    <footer className="bg-black border-t border-white/10 py-8 mt-auto relative z-10">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h3 className="text-2xl font-bold font-montserrat text-yellow-500 mb-4">SPOR ÖTESİ</h3>
        <p className="text-gray-500 text-sm">© 2025 Yapay zeka destekli vizyoner spor platformu.</p>
      </div>
    </footer>
);

// --- 5. ANA UYGULAMA ---

export default function App() {
  const [page, setPage] = useState('home');
  const [user, setUser] = useState(null);

  useEffect(() => {
    if(auth) {
        const unsub = onAuthStateChanged(auth, (u) => setUser(u));
        return () => unsub();
    }
  }, []);

  const handleLogin = async () => {
    if(auth) {
        try { await signInWithPopup(auth, googleProvider); setPage('home'); } 
        catch(e) { console.error(e); }
    }
  };

  const handleLogout = async () => {
    if(auth) { await signOut(auth); setPage('home'); }
  };

  const renderPage = () => {
    switch (page) {
      case 'home': return <HomePage setPage={setPage} user={user} onLogout={handleLogout} />;
      case 'giris': return <GirisPage onLogin={handleLogin} setPage={setPage} />;
      case 'egzersiz': return <EgzersizPage user={user} setPage={setPage} />;
      case 'yoga': return <YogaPage setPage={setPage} />;
      case 'analizler': return <AnalizPage setPage={setPage} />;
      case 'bagis': return <BagisPage user={user} setPage={setPage} />;
      case 'tribun': return <TribunPage setPage={setPage} />; 
      case 'videolar': return <VideoPage setPage={setPage} />;
      case 'admin': return <AdminPage user={user} setPage={setPage} />;
      case 'kalori': return <KaloriPage setPage={setPage} />;
      default: return <HomePage setPage={setPage} user={user} onLogout={handleLogout} />;
    }
  };

  return (
    <div className="font-sans bg-black text-white min-h-screen flex flex-col font-inter selection:bg-yellow-500/30 relative overflow-hidden">
      
      {/* --- YENİ: ARKAPLAN LOGOSU --- */}
      {/* Logoyu en arkaya (z-0) ve sabit (fixed) olarak yerleştiriyoruz. */}
      {/* Opacity-20 ile silikleştiriyoruz. */}
      <div className="fixed inset-0 z-0 flex items-center justify-center pointer-events-none select-none">
          <img
              src="/logo.png"
              alt=""
              className="w-[70%] h-auto object-contain opacity-20 blur-[1px]"
          />
      </div>
      {/* --------------------------- */}

      <main className="flex-grow relative z-10">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}