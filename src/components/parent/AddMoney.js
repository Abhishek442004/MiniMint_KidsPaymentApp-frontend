import React, { useState } from 'react';
import { X, DollarSign, Send, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { walletAPI } from '../../utils/api';

const AddMoney = ({ child, onClose }) => {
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
      alert('Please provide a reason for adding money');
      return;
    }

    setIsSubmitting(true);

    try {
      // Add money to child's wallet via API
      const response = await walletAPI.addFunds(child.id, {
        amount: parseFloat(amount),
        reason: reason.trim()
      });

      if (response.success) {
        setShowSuccess(true);
        setTimeout(() => {
          onClose();
        }, 3000);
      }
    } catch (error) {
      console.error('Add money failed:', error);
      alert('Failed to add money. Please try again.');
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
          <h3 className="text-2xl font-black text-gray-900 mb-2">Money Added!</h3>
          <p className="text-gray-600 mb-6">
            Successfully added ${amount} to {child.name}'s account.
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
          <h2 className="text-2xl font-black text-gray-900">Add Money</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition"
          >
            <X className="w-6 h-6 text-gray-400" />
          </button>
        </div>

        {/* Child Info */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-2xl mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-xl shadow-lg">
              {child.avatar}
            </div>
            <div>
              <p className="font-bold text-gray-900">{child.name}</p>
              <p className="text-sm text-gray-600">Current Balance: ${child.balance.toFixed(2)}</p>
            </div>
          </div>
        </div>

        {/* Quick Amount Buttons */}
        <div className="mb-6">
          <p className="text-sm text-gray-600 mb-3">Quick amounts:</p>
          <div className="grid grid-cols-3 gap-3">
            {quickAmounts.map((quickAmount) => (
              <button
                key={quickAmount}
                onClick={() => handleQuickAmount(quickAmount)}
                className="bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold py-3 px-4 rounded-2xl transition"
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
                className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg font-bold"
                required
              />
            </div>
          </div>

          {/* Reason Input */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Reason for adding money
            </label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="e.g., Allowance, good grades, birthday gift, etc."
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              required
            />
          </div>

          {/* Preview */}
          {amount && (
            <div className="bg-green-50 p-4 rounded-2xl mb-6 border border-green-200">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">New Balance:</span>
                <span className="font-bold text-green-600 text-xl">
                  ${(child.balance + parseFloat(amount || 0)).toFixed(2)}
                </span>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting || !amount || !reason.trim()}
            className={`w-full py-4 rounded-2xl font-black text-lg transition transform hover:scale-105 ${
              isSubmitting || !amount || !reason.trim()
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg hover:shadow-xl'
            }`}
          >
            {isSubmitting ? 'Adding Money...' : `Add $${amount || '0.00'}`}
          </button>
        </form>

        {/* Info Text */}
        <p className="text-xs text-gray-500 text-center mt-4">
          This will immediately add money to {child.name}'s account
        </p>
      </div>
    </div>
  );
};

export default AddMoney;