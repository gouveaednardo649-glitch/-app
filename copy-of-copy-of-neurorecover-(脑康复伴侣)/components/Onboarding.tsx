import React, { useState } from 'react';
import { UserProfile } from '../types';
import { User, Activity, AlertCircle } from 'lucide-react';

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<UserProfile>({
    name: '',
    age: 60,
    conditionType: 'stroke_ischemic',
    affectedSide: 'right',
    mobilityLevel: 'walking_aid',
    setupComplete: true,
    emergencyContact: ''
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleSubmit = () => {
    onComplete(profile);
  };

  return (
    <div className="min-h-screen bg-brand-50 flex flex-col items-center justify-center p-6">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h1 className="text-2xl font-bold text-brand-900 mb-6 text-center">
          欢迎使用脑康复伴侣
        </h1>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2.5 mb-8">
          <div className="bg-brand-500 h-2.5 rounded-full transition-all duration-300" style={{ width: `${(step / 4) * 100}%` }}></div>
        </div>

        {step === 1 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold mb-4">基本信息</h2>
            <div>
              <label className="block text-gray-700 mb-2">您的称呼</label>
              <input 
                type="text" 
                className="w-full p-4 border border-gray-300 rounded-xl text-lg focus:ring-2 focus:ring-brand-500 outline-none"
                placeholder="例如：张叔叔"
                value={profile.name}
                onChange={e => setProfile({...profile, name: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">年龄</label>
              <input 
                type="number" 
                className="w-full p-4 border border-gray-300 rounded-xl text-lg"
                value={profile.age}
                onChange={e => setProfile({...profile, age: parseInt(e.target.value)})}
              />
            </div>
            <button 
              disabled={!profile.name}
              onClick={nextStep}
              className="w-full bg-brand-600 text-white py-4 rounded-xl text-xl font-bold mt-4 disabled:opacity-50"
            >
              下一步
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold mb-4">病情状况</h2>
            <div className="space-y-3">
              <label className="block text-gray-700">类型</label>
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => setProfile({...profile, conditionType: 'stroke_ischemic'})}
                  className={`p-4 rounded-xl border-2 ${profile.conditionType === 'stroke_ischemic' ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-gray-200'}`}
                >
                  脑血栓/梗塞
                </button>
                <button 
                  onClick={() => setProfile({...profile, conditionType: 'stroke_hemorrhagic'})}
                  className={`p-4 rounded-xl border-2 ${profile.conditionType === 'stroke_hemorrhagic' ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-gray-200'}`}
                >
                  脑溢血
                </button>
              </div>
            </div>

             <div className="space-y-3 mt-4">
              <label className="block text-gray-700">受影响侧</label>
              <div className="grid grid-cols-2 gap-3">
                 {['left', 'right', 'both', 'none'].map((side) => (
                   <button
                    key={side}
                    onClick={() => setProfile({...profile, affectedSide: side as any})}
                    className={`p-3 rounded-xl border-2 capitalize ${profile.affectedSide === side ? 'border-brand-500 bg-brand-50' : 'border-gray-200'}`}
                   >
                     {side === 'left' ? '左侧' : side === 'right' ? '右侧' : side === 'both' ? '双侧' : '无明显肢体障碍'}
                   </button>
                 ))}
              </div>
            </div>
            
            <div className="flex gap-3 mt-6">
               <button onClick={prevStep} className="flex-1 bg-gray-200 text-gray-700 py-4 rounded-xl font-semibold">上一步</button>
               <button onClick={nextStep} className="flex-1 bg-brand-600 text-white py-4 rounded-xl font-bold">下一步</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold mb-4">当前行动能力</h2>
            <div className="space-y-3">
              {[
                { val: 'bedridden', label: '需卧床' },
                { val: 'wheelchair', label: '需轮椅' },
                { val: 'walking_aid', label: '需助行器/拐杖' },
                { val: 'independent', label: '可独立行走' }
              ].map((mobility) => (
                <button
                  key={mobility.val}
                  onClick={() => setProfile({...profile, mobilityLevel: mobility.val as any})}
                  className={`w-full p-4 rounded-xl border-2 text-left ${profile.mobilityLevel === mobility.val ? 'border-brand-500 bg-brand-50 font-bold' : 'border-gray-200'}`}
                >
                  {mobility.label}
                </button>
              ))}
            </div>
             <div className="flex gap-3 mt-6">
               <button onClick={prevStep} className="flex-1 bg-gray-200 text-gray-700 py-4 rounded-xl font-semibold">上一步</button>
               <button onClick={nextStep} className="flex-1 bg-brand-600 text-white py-4 rounded-xl font-bold">下一步</button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold mb-4 text-red-600 flex items-center gap-2">
              <AlertCircle /> 紧急联系人
            </h2>
            <p className="text-sm text-gray-500">用于一键求助功能 (SOS)</p>
            <div>
              <label className="block text-gray-700 mb-2">电话号码</label>
              <input 
                type="tel" 
                className="w-full p-4 border border-gray-300 rounded-xl text-xl font-mono"
                placeholder="例如：13812345678"
                value={profile.emergencyContact}
                onChange={e => setProfile({...profile, emergencyContact: e.target.value})}
              />
            </div>
            
            <div className="flex gap-3 mt-6">
               <button onClick={prevStep} className="flex-1 bg-gray-200 text-gray-700 py-4 rounded-xl font-semibold">上一步</button>
               <button 
                 onClick={handleSubmit} 
                 disabled={!profile.emergencyContact}
                 className="flex-1 bg-brand-600 text-white py-4 rounded-xl font-bold disabled:opacity-50"
               >
                 开始康复
               </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};