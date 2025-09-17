import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, Briefcase, Volume2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { VoiceUtils } from '../utils/voice';

export const Landing: React.FC = () => {
  const { state } = useApp();

  useEffect(() => {
    if (state.isVoiceEnabled) {
      VoiceUtils.speak(
        "Welcome to Job ATM. Choose 'I want a Job' if you are looking for work, or 'I want to Hire' if you need to hire workers.",
        state.currentLanguage
      );
    }
  }, [state.currentLanguage, state.isVoiceEnabled]);

  const handleSpeak = (text: string) => {
    if (state.isVoiceEnabled) {
      VoiceUtils.speak(text, state.currentLanguage);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="bg-blue-600 text-white p-4 rounded-full">
              <Briefcase className="w-12 h-12" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Welcome to Job ATM
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Connecting workers with opportunities. Simple, fast, and accessible for everyone.
          </p>
          
          <button
            onClick={() => handleSpeak("Welcome to Job ATM. Choose your option below.")}
            className="flex items-center justify-center space-x-2 mx-auto mb-12 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            <Volume2 className="w-5 h-5" />
            <span>Hear Instructions</span>
          </button>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <Link
              to="/employee/register"
              className="group block"
              onClick={() => handleSpeak("I want a job. Going to employee registration.")}
            >
              <div className="bg-white p-8 rounded-2xl shadow-lg border-2 border-transparent hover:border-green-500 transition-all duration-300 transform hover:scale-105">
                <div className="text-center">
                  <div className="bg-green-100 text-green-600 p-6 rounded-full inline-block mb-6 group-hover:bg-green-500 group-hover:text-white transition-colors">
                    <Users className="w-16 h-16" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">
                    I want a Job
                  </h2>
                  <p className="text-gray-600 text-lg mb-6">
                    Looking for work? Register as an employee and find jobs that match your skills.
                  </p>
                  <div className="bg-green-500 text-white px-8 py-4 rounded-xl font-semibold text-lg group-hover:bg-green-600 transition-colors">
                    Get Started →
                  </div>
                </div>
              </div>
            </Link>

            <Link
              to="/employer/register"
              className="group block"
              onClick={() => handleSpeak("I want to hire. Going to employer registration.")}
            >
              <div className="bg-white p-8 rounded-2xl shadow-lg border-2 border-transparent hover:border-blue-500 transition-all duration-300 transform hover:scale-105">
                <div className="text-center">
                  <div className="bg-blue-100 text-blue-600 p-6 rounded-full inline-block mb-6 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                    <Briefcase className="w-16 h-16" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">
                    I want to Hire
                  </h2>
                  <p className="text-gray-600 text-lg mb-6">
                    Need workers for your business? Register as an employer and post job openings.
                  </p>
                  <div className="bg-blue-500 text-white px-8 py-4 rounded-xl font-semibold text-lg group-hover:bg-blue-600 transition-colors">
                    Get Started →
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>

        <div className="text-center mt-16">
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="bg-yellow-100 text-yellow-600 p-4 rounded-full inline-block mb-4">
                <Volume2 className="w-8 h-8" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Voice Enabled</h3>
              <p className="text-gray-600 text-sm">Use your voice to fill forms and get audio feedback</p>
            </div>
            
            <div className="text-center">
              <div className="bg-purple-100 text-purple-600 p-4 rounded-full inline-block mb-4">
                <Users className="w-8 h-8" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Multiple Languages</h3>
              <p className="text-gray-600 text-sm">Available in Hindi, Tamil, Telugu, Bengali and more</p>
            </div>
            
            <div className="text-center">
              <div className="bg-green-100 text-green-600 p-4 rounded-full inline-block mb-4">
                <Briefcase className="w-8 h-8" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Easy to Use</h3>
              <p className="text-gray-600 text-sm">Simple interface designed for everyone</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};