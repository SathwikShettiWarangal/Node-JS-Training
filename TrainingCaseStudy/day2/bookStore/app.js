import { validateLogin } from './auth/auth.js';
import { fetchBookDetails, checkStock } from './bookstore/inventory.js';
import { processPayment } from './bookstore/payment.js';
import { cart } from './bookstore/cart.js';

validateLogin(101, 'secret')
  .then(user => fetchBookDetails(cart))
  .then(details => checkStock(details))
  .then(() => processPayment(200))
  .then(() => {
    console.log('/ Invoice generated: Invoice #INV1023');
    console.log('Confirmation email sent to: user@example.com');
  })
  .catch(err => {
    console.error(err.message);
    console.log('Order processing stopped');
  });
