export function processPayment(amount) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (amount > 0) {
          console.log(`/ Payment successful: Transaction ID 56892`);
          resolve({ transactionId: 56892 });
        } else {
          reject(new Error('Payment failed'));
        }
      }, 500);
    });
  }
  