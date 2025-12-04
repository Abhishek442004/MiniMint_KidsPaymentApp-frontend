import React, { useState } from 'react';
import { Shield, Plus, Settings, LogOut, Lock, AlertCircle, Clock, DollarSign, CheckCircle, XCircle, Gift, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import ActivityMonitor from './ActivityMonitor';
import ChoreMarketplace from './ChoreMarketplace';
import AddMoney from './AddMoney';

const ParentDashboard = ({ onBack }) => {
  const { logout } = useAuth();
  const [selectedChild, setSelectedChild] = useState(0);
  const [showAddMoney, setShowAddMoney] = useState(false);
  const [selectedChildForMoney, setSelectedChildForMoney] = useState(null);

  const children = [
    { id: 1, name: 'Alex', avatar: '😎', balance: 42.50, status: 'active' },
    { id: 2, name: 'Emma', avatar: '🌸', balance: 68.20, status: 'active' },
  ];

  const recentActivity = [
    { id: 1, child: 'Alex', merchant: 'Star Coffee', amount: -4.50, time: '2 mins ago', status: 'completed' },
    { id: 2, child: 'Emma', merchant: 'Book Store', amount: -15.00, time: '1 hour ago', status: 'completed' },
    { id: 3, child: 'Alex', merchant: 'Chore Reward', amount: 5.00, time: '2 hours ago', status: 'completed' },
    { id: 4, child: 'Emma', type: 'request', amount: 50.00, reason: 'New Sneakers', status: 'pending' },
  ];

  const pendingChores = [
    { id: 1, child: 'Alex', task: 'Walk the Dog', reward: 5.00, status: 'pending' },
    { id: 2, child: 'Emma', task: 'Clean Room', reward: 3.00, status: 'review' },
  ];

  const handleAddMoney = (child) => {
    setSelectedChildForMoney(child);
    setShowAddMoney(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-xl">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Parent Portal</p>
                <p className="text-xl font-black text-gray-900">The Vault</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
               <button
                 onClick={onBack}
                 className="bg-gray-100 p-3 rounded-lg hover:bg-gray-200 transition"
               >
                 <ArrowLeft className="w-6 h-6" />
               </button>
               <button className="bg-gray-100 px-4 py-2 rounded-lg hover:bg-gray-200 transition flex items-center space-x-2">
                 <Plus className="w-5 h-5" />
                 <span className="font-semibold">Add Child</span>
               </button>
               <button className="bg-gray-100 p-3 rounded-lg hover:bg-gray-200 transition">
                 <Settings className="w-6 h-6" />
               </button>
               <button onClick={logout} className="bg-gray-100 p-3 rounded-lg hover:bg-gray-200 transition">
                 <LogOut className="w-6 h-6" />
               </button>
             </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Children Cards */}
        <div className="mb-8">
          <h2 className="text-2xl font-black text-gray-900 mb-4">Family Overview</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {children.map((child, index) => (
              <div 
                key={child.id}
                className={`bg-gradient-to-br from-blue-500 to-purple-600 p-6 rounded-3xl shadow-xl cursor-pointer transform hover:scale-105 transition ${
                  selectedChild === index ? 'ring-4 ring-yellow-400' : ''
                }`}
                onClick={() => setSelectedChild(index)}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-3xl shadow-lg">
                      {child.avatar}
                    </div>
                    <div>
                      <p className="text-2xl font-black text-white">{child.name}</p>
                      <p className="text-white/80 text-sm">Active Account</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white/80 text-sm">Balance</p>
                    <p className="text-3xl font-black text-white">${child.balance.toFixed(2)}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => handleAddMoney(child)}
                    className="bg-white/20 backdrop-blur-sm text-white py-3 rounded-xl font-bold hover:bg-white/30 transition flex items-center justify-center space-x-2"
                  >
                    <Plus className="w-5 h-5" />
                    <span>Add Money</span>
                  </button>
                  <button className="bg-white/20 backdrop-blur-sm text-white py-3 rounded-xl font-bold hover:bg-white/30 transition flex items-center justify-center space-x-2">
                    <Lock className="w-5 h-5" />
                    <span>Freeze Card</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Pending Approvals & Recent Activity */}
          <div className="lg:col-span-2">
            {/* Pending Approvals */}
            <div className="bg-white rounded-3xl shadow-lg p-6 mb-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-black text-gray-900 flex items-center space-x-2">
                  <AlertCircle className="w-6 h-6 text-orange-500" />
                  <span>Pending Approvals</span>
                </h3>
                <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm font-bold">
                  1 Request
                </span>
              </div>

              {recentActivity
                .filter(item => item.status === 'pending')
                .map(item => (
                  <div key={item.id} className="bg-orange-50 p-4 rounded-2xl mb-4">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="font-bold text-gray-900">{item.child} requests</p>
                        <p className="text-3xl font-black text-orange-600">${item.amount.toFixed(2)}</p>
                        <p className="text-gray-600 text-sm mt-1">Reason: {item.reason}</p>
                      </div>
                    </div>
                    <div className="flex space-x-3">
                      <button className="flex-1 bg-green-500 text-white py-3 rounded-xl font-bold hover:bg-green-600 transition flex items-center justify-center space-x-2">
                        <CheckCircle className="w-5 h-5" />
                        <span>Approve</span>
                      </button>
                      <button className="flex-1 bg-red-500 text-white py-3 rounded-xl font-bold hover:bg-red-600 transition flex items-center justify-center space-x-2">
                        <XCircle className="w-5 h-5" />
                        <span>Decline</span>
                      </button>
                    </div>
                  </div>
                ))}
            </div>

            {/* Recent Activity */}
            <ActivityMonitor activities={recentActivity.filter(item => item.status === 'completed')} />
          </div>

          {/* Quick Actions & Chores */}
          <div>
            <div className="bg-white rounded-3xl shadow-lg p-6 mb-6">
              <h3 className="text-xl font-black text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 rounded-xl font-bold shadow-lg hover:shadow-xl transition flex items-center justify-center space-x-2">
                  <Plus className="w-5 h-5" />
                  <span>Send Money</span>
                </button>
                <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 rounded-xl font-bold shadow-lg hover:shadow-xl transition flex items-center justify-center space-x-2">
                  <Gift className="w-5 h-5" />
                  <span>Create Chore</span>
                </button>
                <button className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-4 rounded-xl font-bold shadow-lg hover:shadow-xl transition flex items-center justify-center space-x-2">
                  <Settings className="w-5 h-5" />
                  <span>Set Limits</span>
                </button>
              </div>
            </div>

            {/* Pending Chores */}
            <ChoreMarketplace chores={pendingChores} />
          </div>
        </div>
      </div>

      {/* Add Money Modal */}
      {showAddMoney && selectedChildForMoney && (
        <AddMoney
          child={selectedChildForMoney}
          onClose={() => {
            setShowAddMoney(false);
            setSelectedChildForMoney(null);
          }}
        />
      )}
    </div>
  );
};

export default ParentDashboard;