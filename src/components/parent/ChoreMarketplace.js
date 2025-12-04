import React, { useState } from 'react';

const ChoreMarketplace = ({ chores: initialChores }) => {
  const [chores, setChores] = useState(initialChores);

  const handleApprove = (choreId) => {
    setChores(chores.filter(chore => chore.id !== choreId));
    // In production, call API to approve chore
  };

  const handleDecline = (choreId) => {
    setChores(chores.filter(chore => chore.id !== choreId));
    // In production, call API to decline chore
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg p-6">
      <h3 className="text-xl font-black text-gray-900 mb-4 flex items-center justify-between">
        <span>Pending Chores</span>
        <span className="bg-purple-100 text-purple-600 px-3 py-1 rounded-full text-sm font-bold">
          {chores.length}
        </span>
      </h3>

      <div className="space-y-3">
        {chores.map(chore => (
          <div key={chore.id} className="p-4 bg-purple-50 rounded-xl">
            <div className="flex justify-between items-start mb-2">
              <div>
                <p className="font-bold text-gray-900">{chore.task}</p>
                <p className="text-sm text-gray-600">{chore.child}</p>
              </div>
              <p className="text-lg font-black text-green-600">${chore.reward.toFixed(2)}</p>
            </div>
            {chore.status === 'review' && (
              <div className="flex space-x-2 mt-3">
                <button 
                  onClick={() => handleApprove(chore.id)}
                  className="flex-1 bg-green-500 text-white py-2 rounded-lg text-sm font-bold hover:bg-green-600 transition"
                >
                  Approve
                </button>
                <button 
                  onClick={() => handleDecline(chore.id)}
                  className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg text-sm font-bold hover:bg-gray-400 transition"
                >
                  Decline
                </button>
              </div>
            )}
            {chore.status === 'pending' && (
              <div className="mt-2 text-sm text-gray-500 italic">
                Waiting for {chore.child} to complete...
              </div>
            )}
          </div>
        ))}
      </div>

      {chores.length === 0 && (
        <div className="text-center py-8 text-gray-400">
          <p>No pending chores</p>
        </div>
      )}
    </div>
  );
};

export default ChoreMarketplace;