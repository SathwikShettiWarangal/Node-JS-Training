export function validateLogin(userId, password) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (userId === 101 && password === 'secret') {
          console.log(`/ User login successful: User ID ${userId}`);
          resolve({ userId, email: 'user@example.com' });
        } else {
          reject(new Error('Login failed'));
        }
      }, 500);
    });
  }
  