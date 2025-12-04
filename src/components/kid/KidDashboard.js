import React, { useState } from 'react';
import { Bell, LogOut, Plus, Camera, Home, Target, PieChart, User, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import SavingsGoals from './SavingsGoals';
import ChoresList from './ChoresList';
import SpendAnalysis from './SpendAnalysis';
import RequestMoney from './RequestMoney';

const KidDashboard = ({ onNavigate, onBack }) => {
  const { logout } = useAuth();
  const [balance] = useState(42.50);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showRequestMoney, setShowRequestMoney] = useState(false);

  const recentTransactions = [
    { id: 1, merchant: 'Star Coffee', amount: -4.50, time: '2 mins ago', emoji: '☕' },
    { id: 2, merchant: 'Pizza Palace', amount: -12.00, time: '1 day ago', emoji: '🍕' },
    { id: 3, merchant: 'Chore Reward', amount: 5.00, time: '2 days ago', emoji: '💰' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-400 to-orange-300">
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-2xl border-4 border-white shadow-lg">
                😎
              </div>
              <div>
                <p className="text-white/80 text-sm">Hey there,</p>
                <p className="text-white font-bold text-lg">Alex!</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
               <button
                 onClick={onBack}
                 className="bg-white/20 backdrop-blur-sm p-3 rounded-full hover:bg-white/30 transition"
               >
                 <ArrowLeft className="w-6 h-6 text-white" />
               </button>
               <button
                 onClick={() => setShowNotifications(!showNotifications)}
                 className="relative bg-white/20 backdrop-blur-sm p-3 rounded-full hover:bg-white/30 transition"
               >
                 <Bell className="w-6 h-6 text-white" />
                 <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-white text-xs flex items-center justify-center font-bold">
                   3
                 </span>
               </button>
               <button
                 onClick={logout}
                 className="bg-white/20 backdrop-blur-sm p-3 rounded-full hover:bg-white/30 transition"
               >
                 <LogOut className="w-6 h-6 text-white" />
               </button>
             </div>
          </div>
        </div>
      </div>

      {/* Balance Card */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="bg-gradient-to-br from-yellow-400 to-orange-500 p-8 rounded-3xl shadow-2xl transform hover:scale-105 transition">
          <div className="text-center">
            <p className="text-white/80 font-semibold mb-2">Your Balance</p>
            <h1 className="text-6xl font-black text-white mb-4">${balance.toFixed(2)}</h1>
            <div className="flex items-center justify-center space-x-4">
              <button
                onClick={() => setShowRequestMoney(true)}
                className="bg-white/30 backdrop-blur-sm px-6 py-3 rounded-full text-white font-bold hover:bg-white/40 transition flex items-center space-x-2"
              >
                <Plus className="w-5 h-5" />
                <span>Request Money</span>
              </button>
              <button 
                onClick={() => onNavigate('scan')}
                className="bg-white px-6 py-3 rounded-full text-orange-600 font-bold shadow-lg hover:shadow-xl transition flex items-center space-x-2"
              >
                <Camera className="w-5 h-5" />
                <span>Scan to Pay</span>
              </button>
            </div>
          </div>
        </div>

        {/* Savings Goals */}
        <div className="mt-8">
          <h2 className="text-2xl font-black text-white mb-4 flex items-center space-x-2">
            <Target className="w-7 h-7" />
            <span>Savings Goals</span>
          </h2>
          <SavingsGoals />
        </div>

        {/* Chores */}
        <div className="mt-8">
          <h2 className="text-2xl font-black text-white mb-4 flex items-center space-x-2">
            <span>🎁</span>
            <span>Earn Money</span>
          </h2>
          <ChoresList />
        </div>

        {/* Recent Activity */}
        <div className="mt-8 mb-24">
          <h2 className="text-2xl font-black text-white mb-4 flex items-center space-x-2">
            <span>🕐</span>
            <span>Recent Activity</span>
          </h2>
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden">
            {recentTransactions.map(transaction => (
              <div key={transaction.id} className="flex items-center justify-between p-4 border-b border-gray-100 hover:bg-purple-50 transition">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-2xl">
                    {transaction.emoji}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{transaction.merchant}</p>
                    <p className="text-sm text-gray-500">{transaction.time}</p>
                  </div>
                </div>
                <p className={`text-2xl font-black ${transaction.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {transaction.amount > 0 ? '+' : ''}{transaction.amount.toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-2xl">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-around">
            <button className="flex flex-col items-center space-y-1 text-purple-600">
              <Home className="w-6 h-6" />
              <span className="text-xs font-bold">Home</span>
            </button>
            <button className="flex flex-col items-center space-y-1 text-gray-400 hover:text-purple-600 transition">
              <Target className="w-6 h-6" />
              <span className="text-xs font-bold">Goals</span>
            </button>
            <button 
              onClick={() => onNavigate('scan')}
              className="bg-gradient-to-r from-purple-500 to-pink-500 p-4 rounded-full shadow-lg transform -translate-y-4"
            >
              <Camera className="w-8 h-8 text-white" />
            </button>
            <button className="flex flex-col items-center space-y-1 text-gray-400 hover:text-purple-600 transition">
              <PieChart className="w-6 h-6" />
              <span className="text-xs font-bold">Spending</span>
            </button>
            <button className="flex flex-col items-center space-y-1 text-gray-400 hover:text-purple-600 transition">
              <User className="w-6 h-6" />
              <span className="text-xs font-bold">Profile</span>
            </button>
          </div>
        </div>
      </div>

      {/* Request Money Modal */}
      {showRequestMoney && (
        <RequestMoney onClose={() => setShowRequestMoney(false)} />
      )}
    </div>
  );
};

export default KidDashboard;