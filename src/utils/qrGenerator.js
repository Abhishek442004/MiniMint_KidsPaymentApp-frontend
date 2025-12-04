// Utility functions for generating QR code data

/**
 * Generate QR code data for payment
 * @param {string} merchant - Merchant name
 * @param {number} amount - Payment amount
 * @param {string} emoji - Emoji for the merchant
 * @returns {string} JSON string for QR code
 */
export const generatePaymentQR = (merchant, amount, emoji = '🛒') => {
  return JSON.stringify({
    merchant,
    amount: parseFloat(amount),
    emoji,
    type: 'payment',
    timestamp: new Date().toISOString()
  });
};

/**
 * Generate simple QR code data (merchant:amount format)
 * @param {string} merchant - Merchant name
 * @param {number} amount - Payment amount
 * @returns {string} Simple format string
 */
export const generateSimpleQR = (merchant, amount) => {
  return `${merchant}:${amount}`;
};

// Example QR codes for testing
export const sampleQRCodes = {
  starCoffee: generatePaymentQR('Star Coffee', 4.50, '☕'),
  pizzaPalace: generatePaymentQR('Pizza Palace', 12.00, '🍕'),
  iceCreamShop: generatePaymentQR('Sweet Scoops', 6.75, '🍦'),
  bookstore: generatePaymentQR('Book Haven', 15.99, '📚'),
  simpleFormat: generateSimpleQR('Local Store', 8.50)
};

console.log('Sample QR Codes for testing:');
Object.entries(sampleQRCodes).forEach(([key, value]) => {
  console.log(`${key}: ${value}`);
});