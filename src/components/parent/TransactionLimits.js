import React, { useState } from 'react';
import { Shield } from 'lucide-react';

const TransactionLimits = ({ childName }) => {
  const [limits, setLimits] = useState({
    dailyLimit: 50,
    transactionLimit: 25,
    atmWithdrawal: false,
    onlineTransactions: true,
  });

  const [blockedCategories, setBlockedCategories] = useState({
    liquor: true,
    gambling: true,
    dating: true,
    betting: true,
    tobacco: true,
  });

  const handleLimitChange = (key, value) => {
    setLimits({ ...limits, [key]: value });
  };

  const handleCategoryToggle = (category) => {
    setBlockedCategories({
      ...blockedCategories,
      [category]: !blockedCategories[category]
    });
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg p-6">
      <div className="flex items-center space-x-3 mb-6">
        <Shield className="w-7 h-7 text-blue-500" />
        <h3 className="text-2xl font-black text-gray-900">
          Security Settings for {childName}
        </h3>
      </div>

      {/* Spending Limits */}
      <div className="mb-8">
        <h4 className="font-bold text-gray-900 mb-4">Spending Limits</h4>
        
        <div className="space-y-6">
          {/* Daily Limit */}
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-gray-700">Daily Spend Limit</label>
              <span className="font-bold text-purple-600">${limits.dailyLimit}</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={limits.dailyLimit}
              onChange={(e) => handleLimitChange('dailyLimit', parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          {/* Transaction Limit */}
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-gray-700">Per Transaction Limit</label>
              <span className="font-bold text-purple-600">${limits.transactionLimit}</span>
            </div>
            <input
              type="range"
              min="0"
              max="50"
              value={limits.transactionLimit}
              onChange={(e) => handleLimitChange('transactionLimit', parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Transaction Types */}
      <div className="mb-8">
        <h4 className="font-bold text-gray-900 mb-4">Transaction Types</h4>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
            <span className="font-semibold text-gray-700">ATM Withdrawals</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={limits.atmWithdrawal}
                onChange={(e) => handleLimitChange('atmWithdrawal', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
            </label>
          </div>

          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
            <span className="font-semibold text-gray-700">Online Transactions</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={limits.onlineTransactions}
                onChange={(e) => handleLimitChange('onlineTransactions', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
            </label>
          </div>
        </div>
      </div>

      {/* Blocked Categories */}
      <div>
        <h4 className="font-bold text-gray-900 mb-4">Blocked Categories</h4>
        
        <div className="space-y-2">
          {Object.entries(blockedCategories).map(([category, isBlocked]) => (
            <div 
              key={category}
              className={`flex items-center justify-between p-3 rounded-xl ${
                isBlocked ? 'bg-red-50' : 'bg-gray-50'
              }`}
            >
              <span className="font-semibold text-gray-700 capitalize">{category}</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={isBlocked}
                  onChange={() => handleCategoryToggle(category)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-500"></div>
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Save Button */}
      <button className="w-full mt-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-xl font-bold shadow-lg hover:shadow-xl transition">
        Save Changes
      </button>
    </div>
  );
};

export default TransactionLimits;