import React from 'react';
import { Shield, Sparkles, CheckCircle, Star, ArrowLeft } from 'lucide-react';

const RoleSelector = ({ onSelectRole, onBack }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400">
      <div className="p-6">
        <button
          onClick={onBack}
          className="bg-white/20 backdrop-blur-sm p-3 rounded-full text-white hover:bg-white/30 transition"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
      </div>

      <div className="flex items-center justify-center px-6 pb-6">
        <div className="max-w-4xl w-full">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-black text-white mb-4">Who are you?</h2>
            <p className="text-xl text-white/90">Choose your adventure</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div
              onClick={() => onSelectRole('parent')}
              className="bg-white p-8 rounded-3xl cursor-pointer transform hover:scale-105 transition shadow-2xl hover:shadow-3xl group"
            >
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:rotate-12 transition">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-3 text-center">I'm a Parent</h3>
              <p className="text-gray-600 text-center mb-6">Manage, monitor, and teach financial responsibility</p>
              <div className="bg-purple-50 p-4 rounded-xl">
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-purple-600" />
                    <span>Full control panel</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-purple-600" />
                    <span>Set spending limits</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-purple-600" />
                    <span>Create chore rewards</span>
                  </li>
                </ul>
              </div>
            </div>

            <div
              onClick={() => onSelectRole('kid')}
              className="bg-white p-8 rounded-3xl cursor-pointer transform hover:scale-105 transition shadow-2xl hover:shadow-3xl group"
            >
              <div className="bg-gradient-to-br from-pink-500 to-orange-400 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:rotate-12 transition">
                <Sparkles className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-3 text-center">I'm a Kid</h3>
              <p className="text-gray-600 text-center mb-6">Earn, save, and spend with awesome features</p>
              <div className="bg-orange-50 p-4 rounded-xl">
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center space-x-2">
                    <Star className="w-5 h-5 text-orange-600" />
                    <span>Cool savings goals</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Star className="w-5 h-5 text-orange-600" />
                    <span>Earn from chores</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Star className="w-5 h-5 text-orange-600" />
                    <span>Scan & pay anywhere</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoleSelector;