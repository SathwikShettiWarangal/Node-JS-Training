export function fetchBookDetails(cart) {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log(`/ Book details fetched: ${JSON.stringify(cart)}`);
        resolve(cart);
      }, 500);
    });
  }
  
  export function checkStock(cart) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (cart.includes("Node.js Guide")) {
          reject(new Error('Stock check failed: "Node.js Guide" is out of stock'));
        } else {
          console.log('/ Stock checked: All items available');
          resolve(true);
        }
      }, 500);
    });
  }
  