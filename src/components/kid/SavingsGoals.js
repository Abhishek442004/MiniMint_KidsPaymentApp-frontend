import React from 'react';

const SavingsGoals = () => {
  const savingsGoals = [
    { id: 1, name: 'PlayStation 5', target: 500, current: 200, emoji: '🎮' },
    { id: 2, name: 'New Bike', target: 250, current: 180, emoji: '🚲' },
    { id: 3, name: 'Concert Tickets', target: 100, current: 75, emoji: '🎵' },
  ];

  return (
    <div className="grid md:grid-cols-3 gap-4">
      {savingsGoals.map(goal => {
        const percentage = Math.round((goal.current / goal.target) * 100);
        
        return (
          <div 
            key={goal.id} 
            className="bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-lg hover:shadow-xl transition transform hover:scale-105"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-4xl">{goal.emoji}</span>
              <span className="text-2xl font-bold text-purple-600">{percentage}%</span>
            </div>
            <h3 className="font-bold text-gray-900 text-lg mb-2">{goal.name}</h3>
            
            {/* Progress Bar */}
            <div className="bg-gray-200 h-3 rounded-full overflow-hidden mb-2">
              <div 
                className="bg-gradient-to-r from-purple-500 to-pink-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${percentage}%` }}
              ></div>
            </div>
            
            <p className="text-sm text-gray-600">
              <span className="font-bold text-purple-600">${goal.current}</span> of ${goal.target}
            </p>
            
            {/* Add Money Button */}
            <button className="mt-4 w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 rounded-xl font-bold hover:shadow-lg transition text-sm">
              Add Money
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default SavingsGoals;