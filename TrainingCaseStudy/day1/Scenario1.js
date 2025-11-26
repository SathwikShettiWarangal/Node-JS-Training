let hasItems = new Boolean(true);
let isLoggedIn = new Boolean(false);
let paymentValid = new Boolean(true);

if (hasItems.valueOf() && isLoggedIn.valueOf() && paymentValid.valueOf()) {
  console.log("Checkout successful!");
} else {
  console.log("Checkout failed. Please check cart, login, or payment.");
}