
import React, { useState } from 'react';
import { UserProfile, Goal, ActivityLevel } from '../types';

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<Partial<UserProfile>>({
    name: '',
    weight: 70,
    height: 170,
    age: 25,
    gender: 'male',
    goal: Goal.MAINTAIN,
    activityLevel: ActivityLevel.MODERATE,
  });

  const calculateTarget = () => {
    // Basic BMR calculation (Mifflin-St Jeor)
    const { weight, height, age, gender, goal, activityLevel } = profile as UserProfile;
    let bmr = (10 * weight) + (6.25 * height) - (5 * age);
    bmr = gender === 'male' ? bmr + 5 : bmr - 161;

    let multiplier = 1.2;
    if (activityLevel === ActivityLevel.LIGHT) multiplier = 1.375;
    if (activityLevel === ActivityLevel.MODERATE) multiplier = 1.55;
    if (activityLevel === ActivityLevel.VERY) multiplier = 1.725;

    let target = Math.round(bmr * multiplier);

    if (goal === Goal.LOSS) target -= 500;
    if (goal === Goal.GAIN) target += 500;

    return target;
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else {
      onComplete({
        ...profile,
        dailyCalorieTarget: calculateTarget()
      } as UserProfile);
    }
  };

  return (
    <div className="min-h-screen bg-orange-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-[40px] shadow-2xl overflow-hidden">
        <div className="p-8 pt-12 text-center">
          <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-500 mx-auto mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          
          <div className="mb-8">
            <div className="flex justify-center space-x-2 mb-2">
              {[1, 2, 3].map(i => (
                <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${step === i ? 'w-8 bg-orange-500' : 'w-2 bg-gray-200'}`} />
              ))}
            </div>
            <h2 className="text-2xl font-black text-gray-800">
              {step === 1 ? 'Welcome to Swasthya' : step === 2 ? 'Your Body Stats' : 'Set Your Goal'}
            </h2>
          </div>

          <div className="space-y-6 text-left min-h-[250px]">
            {step === 1 && (
              <div className="space-y-4">
                <label className="block">
                  <span className="text-sm font-bold text-gray-700">What's your name?</span>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={e => setProfile({...profile, name: e.target.value})}
                    className="mt-1 block w-full bg-gray-50 border-gray-100 rounded-2xl p-4 outline-none focus:ring-2 focus:ring-orange-200"
                    placeholder="Enter name"
                  />
                </label>
                <div className="flex space-x-4">
                  {['male', 'female'].map(g => (
                    <button
                      key={g}
                      onClick={() => setProfile({...profile, gender: g as any})}
                      className={`flex-1 py-4 rounded-2xl font-bold transition-all border-2 ${profile.gender === g ? 'bg-orange-500 text-white border-orange-500' : 'bg-white text-gray-400 border-gray-100'}`}
                    >
                      {g.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="grid grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-sm font-bold text-gray-700">Weight (kg)</span>
                  <input
                    type="number"
                    value={profile.weight}
                    onChange={e => setProfile({...profile, weight: Number(e.target.value)})}
                    className="mt-1 block w-full bg-gray-50 border-gray-100 rounded-2xl p-4 outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-bold text-gray-700">Height (cm)</span>
                  <input
                    type="number"
                    value={profile.height}
                    onChange={e => setProfile({...profile, height: Number(e.target.value)})}
                    className="mt-1 block w-full bg-gray-50 border-gray-100 rounded-2xl p-4 outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-bold text-gray-700">Age</span>
                  <input
                    type="number"
                    value={profile.age}
                    onChange={e => setProfile({...profile, age: Number(e.target.value)})}
                    className="mt-1 block w-full bg-gray-50 border-gray-100 rounded-2xl p-4 outline-none"
                  />
                </label>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-3">
                {Object.values(Goal).map(g => (
                  <button
                    key={g}
                    onClick={() => setProfile({...profile, goal: g})}
                    className={`w-full p-4 rounded-2xl text-left border-2 flex justify-between items-center transition-all ${profile.goal === g ? 'border-orange-500 bg-orange-50' : 'border-gray-100 bg-white'}`}
                  >
                    <span className={`font-bold ${profile.goal === g ? 'text-orange-600' : 'text-gray-500'}`}>{g}</span>
                    {profile.goal === g && <div className="w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center text-white text-[10px]">✓</div>}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={handleNext}
            className="w-full mt-10 bg-gray-900 text-white font-bold py-5 rounded-3xl hover:bg-black transition-all shadow-xl"
          >
            {step === 3 ? 'Start My Journey' : 'Continue'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
