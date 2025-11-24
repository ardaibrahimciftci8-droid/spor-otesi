"use client";

import { useState } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { Send, Loader2, Sparkles, Heart, Wind } from 'lucide-react';

export default function YogaPage() {
  const [userInfo, setUserInfo] = useState({
    experience: 'başlangıç',
    goal: '',
    duration: '20',
    focus: ''
  });
  const [routine, setRoutine] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setRoutine('');

    try {
      const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY || '');
      const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

      const prompt = `Sen bir yoga ve meditasyon uzmanısın. Aşağıdaki bilgilere göre kişiselleştirilmiş bir yoga rutini oluştur.

Kullanıcı Bilgileri:
- Deneyim Seviyesi: ${userInfo.experience}
- Hedef: ${userInfo.goal}
- Süre: ${userInfo.duration} dakika
- Odaklanılan Alan: ${userInfo.focus || 'Genel'}

Lütfen şunları içeren detaylı bir yoga rutini hazırla:
1. Isınma hareketleri
2. Ana yoga pozları (asanalar) - her poz için açıklama ve faydaları
3. Nefes çalışması (pranayama) önerileri
4. Meditasyon rehberi
5. Soğuma ve gevşeme

Rutin ${userInfo.duration} dakikaya uygun olmalı. Türkçe yanıt ver ve her adımı detaylı açıkla.`;

      const result = await model.generateContent(prompt);
      const generatedText = result.response.text();
      setRoutine(generatedText);
    } catch (err: any) {
      console.error('Gemini API hatası:', err);
      setError('Yoga rutini oluşturulurken bir hata oluştu. Lütfen API anahtarınızı kontrol edin.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-primary-dark py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-accent/20 rounded-full mb-4">
            <Sparkles className="text-primary-accent" size={32} />
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">Yoga & Meditasyon</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Gemini AI ile kişiselleştirilmiş yoga rutinleri ve meditasyon rehberleri oluşturun.
          </p>
        </div>

        <div className="bg-primary-gray rounded-lg p-6 mb-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="goal" className="block text-sm font-medium text-gray-300 mb-2">
                <Heart className="inline mr-2" size={16} />
                Hedefiniz
              </label>
              <input
                type="text"
                id="goal"
                value={userInfo.goal}
                onChange={(e) => setUserInfo({ ...userInfo, goal: e.target.value })}
                placeholder="Örn: Stres azaltma, esneklik geliştirme, güç kazanma, zihinsel sakinlik"
                className="w-full px-4 py-3 bg-primary-gray-light border border-primary-gray-light rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-accent focus:ring-2 focus:ring-primary-accent/20"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="experience" className="block text-sm font-medium text-gray-300 mb-2">
                  Deneyim Seviyesi
                </label>
                <select
                  id="experience"
                  value={userInfo.experience}
                  onChange={(e) => setUserInfo({ ...userInfo, experience: e.target.value })}
                  className="w-full px-4 py-3 bg-primary-gray-light border border-primary-gray-light rounded-lg text-white focus:outline-none focus:border-primary-accent focus:ring-2 focus:ring-primary-accent/20"
                >
                  <option value="başlangıç">Başlangıç</option>
                  <option value="orta">Orta</option>
                  <option value="ileri">İleri</option>
                </select>
              </div>

              <div>
                <label htmlFor="duration" className="block text-sm font-medium text-gray-300 mb-2">
                  <Wind className="inline mr-2" size={16} />
                  Süre (dakika)
                </label>
                <select
                  id="duration"
                  value={userInfo.duration}
                  onChange={(e) => setUserInfo({ ...userInfo, duration: e.target.value })}
                  className="w-full px-4 py-3 bg-primary-gray-light border border-primary-gray-light rounded-lg text-white focus:outline-none focus:border-primary-accent focus:ring-2 focus:ring-primary-accent/20"
                >
                  <option value="15">15 dakika</option>
                  <option value="20">20 dakika</option>
                  <option value="30">30 dakika</option>
                  <option value="45">45 dakika</option>
                  <option value="60">60 dakika</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="focus" className="block text-sm font-medium text-gray-300 mb-2">
                Odaklanılan Alan (Opsiyonel)
              </label>
              <input
                type="text"
                id="focus"
                value={userInfo.focus}
                onChange={(e) => setUserInfo({ ...userInfo, focus: e.target.value })}
                placeholder="Örn: Omuzlar, bel, kalça, zihin-beden bağlantısı"
                className="w-full px-4 py-3 bg-primary-gray-light border border-primary-gray-light rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-accent focus:ring-2 focus:ring-primary-accent/20"
              />
            </div>

            <button
              type="submit"
              disabled={loading || !userInfo.goal.trim()}
              className="w-full flex items-center justify-center px-6 py-3 bg-primary-accent text-primary-dark font-semibold rounded-lg hover:bg-opacity-90 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 animate-spin" size={20} />
                  Rutin Oluşturuluyor...
                </>
              ) : (
                <>
                  <Send className="mr-2" size={20} />
                  Yoga Rutini Oluştur
                </>
              )}
            </button>
          </form>
        </div>

        {error && (
          <div className="bg-red-900/20 border border-red-500/50 rounded-lg p-4 mb-6">
            <p className="text-red-400">{error}</p>
          </div>
        )}

        {routine && (
          <div className="bg-primary-gray rounded-lg p-6">
            <h2 className="text-2xl font-semibold text-white mb-4 flex items-center">
              <Sparkles className="mr-2 text-primary-accent" size={24} />
              Kişiselleştirilmiş Yoga Rutininiz
            </h2>
            <div className="prose prose-invert max-w-none">
              <div className="text-gray-300 whitespace-pre-wrap leading-relaxed">
                {routine}
              </div>
            </div>
          </div>
        )}

        {!routine && !loading && (
          <div className="bg-primary-gray rounded-lg p-6 text-center">
            <p className="text-gray-400">
              Yoga rutini almak için yukarıdaki formu doldurun ve "Yoga Rutini Oluştur" butonuna tıklayın.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

















