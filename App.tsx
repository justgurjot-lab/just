
import React, { useState, useEffect, useCallback } from 'react';
import { UserProfile, FoodEntry, Goal, ActivityLevel, MealSuggestion, HealthTip } from './types';
import { DEFAULT_USER_PROFILE } from './constants';
import Header from './components/Header';
import CalorieDisplay from './components/CalorieDisplay';
import FoodInput from './components/FoodInput';
import MealSuggestions from './components/MealSuggestions';
import HealthTips from './components/HealthTips';
import Onboarding from './components/Onboarding';
import { getDailyMealSuggestions, getHealthTips } from './services/geminiService';

const App: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('swasthya_profile');
    return saved ? JSON.parse(saved) : null;
  });

  const [logs, setLogs] = useState<FoodEntry[]>(() => {
    const saved = localStorage.getItem('swasthya_logs');
    const logs = saved ? JSON.parse(saved) : [];
    // Only return today's logs
    const today = new Date().setHours(0,0,0,0);
    return logs.filter((log: FoodEntry) => log.timestamp >= today);
  });

  const [suggestions, setSuggestions] = useState<MealSuggestion[]>([]);
  const [tips, setTips] = useState<HealthTip[]>([]);
  const [isLoadingContent, setIsLoadingContent] = useState(false);

  useEffect(() => {
    if (profile) {
      localStorage.setItem('swasthya_profile', JSON.stringify(profile));
      refreshAIContent();
    }
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('swasthya_logs', JSON.stringify(logs));
  }, [logs]);

  const refreshAIContent = async () => {
    if (!profile) return;
    setIsLoadingContent(true);
    try {
      const [newSuggestions, newTips] = await Promise.all([
        getDailyMealSuggestions(profile),
        getHealthTips(profile)
      ]);
      setSuggestions(newSuggestions);
      setTips(newTips);
    } catch (error) {
      console.error("Failed to fetch AI content", error);
    } finally {
      setIsLoadingContent(false);
    }
  };

  const handleProfileComplete = (newProfile: UserProfile) => {
    setProfile(newProfile);
  };

  const handleAddLog = (entry: FoodEntry) => {
    setLogs(prev => [entry, ...prev]);
  };

  const handleRemoveLog = (id: string) => {
    setLogs(prev => prev.filter(l => l.id !== id));
  };

  const totalConsumed = logs.reduce((acc, log) => acc + log.calories, 0);

  if (!profile) {
    return <Onboarding onComplete={handleProfileComplete} />;
  }

  return (
    <div className="min-h-screen bg-[#fcfaf7] pb-24">
      <Header profile={profile} onEditProfile={() => setProfile(null)} />
      
      <main className="max-w-md mx-auto px-4 pt-4 space-y-6">
        <CalorieDisplay 
          consumed={totalConsumed} 
          target={profile.dailyCalorieTarget} 
          logs={logs}
          onRemove={handleRemoveLog}
        />

        <FoodInput onAddLog={handleAddLog} />

        <div className="space-y-6">
          <section>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-800">Your Daily Plan</h2>
              <button 
                onClick={refreshAIContent}
                className="text-orange-600 text-sm font-semibold hover:underline"
              >
                Refresh
              </button>
            </div>
            <MealSuggestions suggestions={suggestions} isLoading={isLoadingContent} />
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-800 mb-4">Pro-Healthy Tips</h2>
            <HealthTips tips={tips} isLoading={isLoadingContent} />
          </section>
        </div>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t p-4 text-center text-xs text-gray-400">
        © 2024 Swasthya Indian Calorie Tracker • AI Powered
      </footer>
    </div>
  );
};

export default App;
