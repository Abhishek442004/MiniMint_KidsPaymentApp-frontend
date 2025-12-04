import React from 'react';

const SpendAnalysis = () => {
  const spendingData = [
    { category: 'Food', amount: 45.50, percentage: 35, color: 'from-orange-400 to-red-500', emoji: '🍔' },
    { category: 'Games', amount: 32.00, percentage: 25, color: 'from-purple-400 to-pink-500', emoji: '🎮' },
    { category: 'Books', amount: 26.00, percentage: 20, color: 'from-blue-400 to-indigo-500', emoji: '📚' },
    { category: 'Toys', amount: 19.50, percentage: 15, color: 'from-pink-400 to-rose-500', emoji: '🧸' },
    { category: 'Other', amount: 6.50, percentage: 5, color: 'from-gray-400 to-gray-500', emoji: '📦' },
  ];

  const totalSpent = spendingData.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-lg">
      <h3 className="text-2xl font-black text-gray-900 mb-6">Where Your Money Goes</h3>
      
      {/* Pie Chart Visualization (Simple Bar Version) */}
      <div className="space-y-4 mb-6">
        {spendingData.map((item, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-2xl">{item.emoji}</span>
                <span className="font-bold text-gray-900">{item.category}</span>
              </div>
              <span className="text-lg font-black text-purple-600">
                ${item.amount.toFixed(2)}
              </span>
            </div>
            
            {/* Progress Bar */}
            <div className="bg-gray-200 h-4 rounded-full overflow-hidden">
              <div 
                className={`bg-gradient-to-r ${item.color} h-full rounded-full transition-all duration-500 flex items-center justify-end pr-2`}
                style={{ width: `${item.percentage}%` }}
              >
                <span className="text-white text-xs font-bold">{item.percentage}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Total */}
      <div className="border-t border-gray-200 pt-4">
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-gray-700">Total Spent This Month</span>
          <span className="text-2xl font-black text-purple-600">
            ${totalSpent.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Insights */}
      <div className="mt-6 bg-purple-50 p-4 rounded-xl">
        <p className="text-sm font-semibold text-purple-900 mb-2">💡 Money Tip:</p>
        <p className="text-sm text-purple-700">
          You're spending a lot on food! Try packing lunch to save more for your PlayStation 5 goal. 🎮
        </p>
      </div>
    </div>
  );
};

export default SpendAnalysis;