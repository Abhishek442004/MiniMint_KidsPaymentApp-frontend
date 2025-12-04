import React, { useState } from 'react';
import { CheckCircle } from 'lucide-react';

const ChoresList = () => {
  const [chores, setChores] = useState([
    { id: 1, name: 'Walk the Dog', reward: 5.00, status: 'pending', icon: '🐕' },
    { id: 2, name: 'Clean Your Room', reward: 3.00, status: 'completed', icon: '🧹' },
    { id: 3, name: 'Do Homework', reward: 2.00, status: 'pending', icon: '📚' },
    { id: 4, name: 'Wash Dishes', reward: 2.50, status: 'pending', icon: '🍽️' },
  ]);

  const handleComplete = (choreId) => {
    setChores(chores.map(chore => 
      chore.id === choreId 
        ? { ...chore, status: 'completed' } 
        : chore
    ));
  };

  return (
    <div className="grid md:grid-cols-3 gap-4">
      {chores.map(chore => (
        <div 
          key={chore.id} 
          className={`p-6 rounded-2xl shadow-lg transition transform hover:scale-105 ${
            chore.status === 'completed' 
              ? 'bg-green-100 border-2 border-green-500' 
              : 'bg-white'
          }`}
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-4xl">{chore.icon}</span>
            {chore.status === 'completed' && (
              <CheckCircle className="w-8 h-8 text-green-600" />
            )}
          </div>
          
          <h3 className="font-bold text-gray-900 text-lg mb-2">{chore.name}</h3>
          <p className="text-3xl font-black text-green-600 mb-4">
            ${chore.reward.toFixed(2)}
          </p>
          
          {chore.status === 'pending' ? (
            <button 
              onClick={() => handleComplete(chore.id)}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-xl font-bold hover:shadow-lg transition"
            >
              Mark Complete
            </button>
          ) : (
            <div className="w-full bg-green-500 text-white py-3 rounded-xl font-bold text-center flex items-center justify-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>Completed! 🎉</span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default ChoresList;