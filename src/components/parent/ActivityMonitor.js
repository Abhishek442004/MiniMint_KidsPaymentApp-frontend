import React from 'react';
import { Clock, DollarSign } from 'lucide-react';

const ActivityMonitor = ({ activities }) => {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-6">
      <h3 className="text-xl font-black text-gray-900 mb-6 flex items-center space-x-2">
        <Clock className="w-6 h-6 text-blue-500" />
        <span>Recent Activity</span>
      </h3>

      <div className="space-y-3">
        {activities.map(item => (
          <div 
            key={item.id} 
            className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="font-bold text-gray-900">{item.child}</p>
                <p className="text-sm text-gray-600">{item.merchant}</p>
                <p className="text-xs text-gray-400">{item.time}</p>
              </div>
            </div>
            <p className={`text-xl font-black ${item.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {item.amount > 0 ? '+' : ''}{item.amount.toFixed(2)}
            </p>
          </div>
        ))}
      </div>

      {activities.length === 0 && (
        <div className="text-center py-8 text-gray-400">
          <Clock className="w-12 h-12 mx-auto mb-2 opacity-50" />
          <p>No recent activity</p>
        </div>
      )}
    </div>
  );
};

export default ActivityMonitor;