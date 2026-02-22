import React, { useState } from 'react';
import { Phone, X } from 'lucide-react';

interface SOSButtonProps {
  emergencyContact: string;
}

export const SOSButton: React.FC<SOSButtonProps> = ({ emergencyContact }) => {
  const [showConfirm, setShowConfirm] = useState(false);

  const handleCall = () => {
    window.location.href = `tel:${emergencyContact}`;
    setShowConfirm(false);
  };

  return (
    <>
      <button 
        onClick={() => setShowConfirm(true)}
        className="fixed top-4 right-4 z-50 bg-sos-red text-white p-3 rounded-full shadow-lg border-4 border-white animate-pulse hover:animate-none active:scale-95 transition-transform"
        aria-label="SOS Emergency Help"
      >
        <span className="font-black text-xs block text-center leading-none mb-1">SOS</span>
        <Phone size={24} fill="currentColor" />
      </button>

      {showConfirm && (
        <div className="fixed inset-0 z-[60] bg-black/80 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 w-full max-w-sm text-center animate-bounce-in">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Phone size={40} className="text-sos-red" />
            </div>
            <h2 className="text-3xl font-black text-gray-900 mb-2">确认呼救?</h2>
            <p className="text-gray-600 mb-8 text-lg">将立即拨打: <span className="font-mono font-bold">{emergencyContact}</span></p>
            
            <div className="space-y-4">
              <button 
                onClick={handleCall}
                className="w-full bg-sos-red text-white py-6 rounded-2xl text-2xl font-bold shadow-xl hover:bg-sos-dark"
              >
                立即拨打
              </button>
              <button 
                onClick={() => setShowConfirm(false)}
                className="w-full bg-gray-200 text-gray-700 py-4 rounded-2xl text-xl font-semibold"
              >
                取消
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};