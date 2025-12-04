import React, { useState } from 'react';
import { X, Send, DollarSign } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { transactionAPI } from '../../utils/api';

const RequestMoney = ({ onClose }) => {
  const { user } = useAuth();
  const [amount, setAmount] = useState('');
  const [reason, setReason] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const quickAmounts = [5, 10, 15, 20, 25, 50];

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!amount || parseFloat(amount) <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    if (!reason.trim()) {
      alert('Please provide a reason for the request');
      return;
    }

    setIsSubmitting(true);

    try {
      // Create a money request transaction
      const requestData = {
        type: 'request',
        amount: parseFloat(amount),
        reason: reason.trim(),
        requestedFrom: user.parentId, // Request from parent
        description: `Money request: ${reason.trim()}`,
        emoji: '💰'
      };

      const response = await transactionAPI.create(requestData);

      if (response.success) {
        setShowSuccess(true);
        setTimeout(() => {
          onClose();
        }, 3000);
      }
    } catch (error) {
      console.error('Request failed:', error);
      alert('Failed to send money request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleQuickAmount = (quickAmount) => {
    setAmount(quickAmount.toString());
  };

  if (showSuccess) {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-6 z-50">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full text-center shadow-2xl">
          <div className="w-20 h-20 bg-green-100 rounded-full mx-auto flex items-center justify-center mb-6">
            <Send className="w-10 h-10 text-green-600" />
          </div>
          <h3 className="text-2xl font-black text-gray-900 mb-2">Request Sent!</h3>
          <p className="text-gray-600 mb-6">
            Your money request for ${amount} has been sent to your parent for approval.
          </p>
          <div className="text-4xl animate-bounce">🎉</div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-6 z-50">
      <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-black text-gray-900">Request Money</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition"
          >
            <X className="w-6 h-6 text-gray-400" />
          </button>
        </div>

        {/* Quick Amount Buttons */}
        <div className="mb-6">
          <p className="text-sm text-gray-600 mb-3">Quick amounts:</p>
          <div className="grid grid-cols-3 gap-3">
            {quickAmounts.map((quickAmount) => (
              <button
                key={quickAmount}
                onClick={() => handleQuickAmount(quickAmount)}
                className="bg-purple-50 hover:bg-purple-100 text-purple-700 font-bold py-3 px-4 rounded-2xl transition"
              >
                ${quickAmount}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Amount Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Amount ($)
            </label>
            <div className="relative">
              <DollarSign className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="number"
                step="0.01"
                min="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-transparent text-lg font-bold"
                required
              />
            </div>
          </div>

          {/* Reason Input */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Reason for request
            </label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="e.g., Need money for school supplies, birthday gift, etc."
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting || !amount || !reason.trim()}
            className={`w-full py-4 rounded-2xl font-black text-lg transition transform hover:scale-105 ${
              isSubmitting || !amount || !reason.trim()
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg hover:shadow-xl'
            }`}
          >
            {isSubmitting ? 'Sending Request...' : 'Send Request'}
          </button>
        </form>

        {/* Info Text */}
        <p className="text-xs text-gray-500 text-center mt-4">
          Your parent will review and approve this request
        </p>
      </div>
    </div>
  );
};

export default RequestMoney;