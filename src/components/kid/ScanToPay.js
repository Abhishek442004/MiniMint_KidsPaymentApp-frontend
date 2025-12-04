import React, { useState, useRef, useEffect } from 'react';
import { ArrowRight, Camera, X } from 'lucide-react';
import QrScanner from 'qr-scanner';
import { transactionAPI } from '../../utils/api';
import { useAuth } from '../../context/AuthContext';

const ScanToPay = ({ onBack, onClose }) => {
  const { user } = useAuth();
  const [scanning, setScanning] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [paymentData, setPaymentData] = useState(null);
  const [error, setError] = useState(null);
  const [hasCamera, setHasCamera] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const videoRef = useRef(null);
  const qrScannerRef = useRef(null);

  useEffect(() => {
    // Check if camera is available
    QrScanner.hasCamera().then(setHasCamera);

    if (scanning && hasCamera) {
      startScanning();
    }

    return () => {
      stopScanning();
    };
  }, [scanning, hasCamera]);

  const startScanning = async () => {
    try {
      if (!videoRef.current) return;

      const qrScanner = new QrScanner(
        videoRef.current,
        (result) => {
          handleQrCodeDetected(result.data);
        },
        {
          onDecodeError: (err) => {
            // Ignore decode errors, they're normal
          },
          highlightScanRegion: true,
          highlightCodeOutline: true,
        }
      );

      qrScannerRef.current = qrScanner;
      await qrScanner.start();
    } catch (err) {
      setError('Failed to access camera. Please check permissions.');
      console.error('Camera access error:', err);
    }
  };

  const stopScanning = () => {
    if (qrScannerRef.current) {
      qrScannerRef.current.stop();
      qrScannerRef.current.destroy();
      qrScannerRef.current = null;
    }
  };

  const handleQrCodeDetected = (qrData) => {
    try {
      // Stop scanning
      stopScanning();

      // Parse QR code data (assuming JSON format: {"merchant":"Star Coffee","amount":4.50,"emoji":"☕"})
      const parsedData = JSON.parse(qrData);

      if (parsedData.merchant && parsedData.amount) {
        setPaymentData({
          merchant: parsedData.merchant,
          amount: parseFloat(parsedData.amount),
          emoji: parsedData.emoji || '🛒'
        });
        setScanning(false);
        setShowConfirm(true);
      } else {
        setError('Invalid QR code format');
      }
    } catch (err) {
      // If not JSON, try simple format: "merchant:amount"
      const simpleFormat = qrData.split(':');
      if (simpleFormat.length === 2) {
        const merchant = simpleFormat[0].trim();
        const amount = parseFloat(simpleFormat[1].trim());

        if (merchant && !isNaN(amount)) {
          setPaymentData({
            merchant,
            amount,
            emoji: '🛒'
          });
          setScanning(false);
          setShowConfirm(true);
        } else {
          setError('Invalid QR code format');
        }
      } else {
        setError('Invalid QR code format');
      }
    }
  };

  const handleManualScan = () => {
    // Fallback for demo/testing
    setPaymentData({
      merchant: 'Star Coffee',
      amount: 4.50,
      emoji: '☕'
    });
    setScanning(false);
    setShowConfirm(true);
  };

  const handlePay = async () => {
    if (!paymentData) return;

    setIsProcessing(true);
    try {
      // Create transaction via API
      const transactionData = {
        type: 'payment',
        amount: paymentData.amount,
        merchant: {
          name: paymentData.merchant,
          category: 'retail', // Default category
          mcc: '0000' // Default MCC
        },
        description: `Payment to ${paymentData.merchant}`,
        emoji: paymentData.emoji
      };

      const response = await transactionAPI.create(transactionData);

      if (response.data.success) {
        setShowConfirm(false);
        setShowSuccess(true);
        setTimeout(() => {
          onClose();
        }, 3000);
      }
    } catch (error) {
      console.error('Payment failed:', error);
      setError(error.response?.data?.message || 'Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  // Success Screen
  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center p-6">
        <div className="text-center">
          <div className="mb-8 animate-bounce">
            <div className="w-32 h-32 bg-white rounded-full mx-auto flex items-center justify-center text-6xl shadow-2xl">
              🎉
            </div>
          </div>
          <h2 className="text-5xl font-black text-white mb-4">Payment Success!</h2>
          <p className="text-2xl text-white/90 mb-2">Paid ${paymentData.amount.toFixed(2)}</p>
          <p className="text-xl text-white/80">at {paymentData.merchant}</p>
          <div className="mt-8 flex space-x-4 text-6xl justify-center">
            <span className="animate-pulse">✨</span>
            <span className="animate-pulse animation-delay-200">🎊</span>
            <span className="animate-pulse animation-delay-400">🌟</span>
          </div>
        </div>
      </div>
    );
  }

  // Confirmation Screen
  if (showConfirm && paymentData) {
    const currentBalance = user?.balance || 0;
    const afterPayment = currentBalance - paymentData.amount;

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-400 to-orange-300 flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl">
          <div className="text-center mb-6">
            <div className="w-24 h-24 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full mx-auto flex items-center justify-center text-5xl mb-4 shadow-xl">
              {paymentData.emoji}
            </div>
            <h3 className="text-3xl font-black text-gray-900 mb-2">{paymentData.merchant}</h3>
            <p className="text-5xl font-black text-purple-600">${paymentData.amount.toFixed(2)}</p>
          </div>

          <div className="bg-purple-50 p-4 rounded-2xl mb-6">
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">Current Balance</span>
              <span className="font-bold">${currentBalance.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">After Payment</span>
              <span className={`font-bold ${afterPayment >= 0 ? 'text-purple-600' : 'text-red-600'}`}>
                ${afterPayment.toFixed(2)}
              </span>
            </div>
          </div>

          {afterPayment < 0 && (
            <div className="bg-red-50 p-4 rounded-2xl mb-6 border border-red-200">
              <p className="text-red-600 text-sm font-medium">⚠️ Insufficient balance for this payment</p>
            </div>
          )}

          <div className="space-y-3">
            <button
              onClick={handlePay}
              disabled={afterPayment < 0 || isProcessing}
              className={`w-full py-4 rounded-2xl font-black text-lg shadow-lg transition transform hover:scale-105 ${
                afterPayment >= 0 && !isProcessing
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-xl'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {isProcessing
                ? 'Processing...'
                : afterPayment >= 0
                  ? 'Slide to Pay →'
                  : 'Insufficient Balance'
              }
            </button>
            <button
              onClick={() => {
                setShowConfirm(false);
                setScanning(true);
                setPaymentData(null);
              }}
              className="w-full bg-gray-200 text-gray-700 py-4 rounded-2xl font-bold hover:bg-gray-300 transition"
            >
              Scan Another Code
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Scanning Screen
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-400 to-orange-300">
      <div className="p-6">
        <button
          onClick={onBack}
          className="bg-white/20 backdrop-blur-sm p-3 rounded-full text-white hover:bg-white/30 transition"
        >
          <ArrowRight className="w-6 h-6 transform rotate-180" />
        </button>
      </div>

      <div className="flex items-center justify-center px-6" style={{ height: 'calc(100vh - 120px)' }}>
        <div className="text-center w-full max-w-md">
          <h2 className="text-4xl font-black text-white mb-8">Scan QR Code</h2>

          <div className="relative">
            {/* Camera View */}
            <div className="w-full aspect-square bg-black rounded-3xl border-4 border-white/30 overflow-hidden relative">
              {hasCamera ? (
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover"
                  playsInline
                  muted
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gray-800">
                  <Camera className="w-24 h-24 text-white/50" />
                </div>
              )}

              {/* Scanning Animation */}
              {scanning && hasCamera && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-full h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent animate-pulse"></div>
                </div>
              )}

              {/* Corner Brackets */}
              <div className="absolute top-8 left-8 w-16 h-16 border-l-4 border-t-4 border-yellow-400 rounded-tl-2xl"></div>
              <div className="absolute top-8 right-8 w-16 h-16 border-r-4 border-t-4 border-yellow-400 rounded-tr-2xl"></div>
              <div className="absolute bottom-8 left-8 w-16 h-16 border-l-4 border-b-4 border-yellow-400 rounded-bl-2xl"></div>
              <div className="absolute bottom-8 right-8 w-16 h-16 border-r-4 border-b-4 border-yellow-400 rounded-br-2xl"></div>
            </div>
          </div>

          {error && (
            <div className="mt-4 p-4 bg-red-500/20 backdrop-blur-sm rounded-2xl border border-red-400/30">
              <p className="text-red-100 text-sm">{error}</p>
            </div>
          )}

          <p className="text-white text-xl font-semibold mt-8">
            {hasCamera ? 'Align QR code within the frame' : 'Camera not available'}
          </p>

          {!hasCamera && (
            <button
              onClick={handleManualScan}
              className="mt-8 bg-white px-8 py-4 rounded-full font-bold text-purple-600 shadow-2xl hover:shadow-3xl transition transform hover:scale-105"
            >
              Simulate Scan (Demo)
            </button>
          )}

          {hasCamera && scanning && (
            <div className="mt-8 space-y-3">
              <button
                onClick={() => {
                  stopScanning();
                  setScanning(false);
                }}
                className="w-full bg-red-500 px-8 py-4 rounded-full font-bold text-white shadow-2xl hover:shadow-3xl transition transform hover:scale-105 flex items-center space-x-2"
              >
                <X className="w-5 h-5" />
                <span>Stop Scanning</span>
              </button>
              <button
                onClick={handleManualScan}
                className="w-full bg-purple-600 px-8 py-4 rounded-full font-bold text-white shadow-2xl hover:shadow-3xl transition transform hover:scale-105"
              >
                Simulate Payment (Demo)
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ScanToPay;