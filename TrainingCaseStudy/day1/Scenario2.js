let price = 120;
let quantity = 6;


if (!Number.isInteger(quantity)) {
  console.log("Invalid quantity. Must be an integer.");
} else {
  let total = price * quantity;


  if (total > 500) {
    total = total * 0.9; 
  }
  
  let finalAmount = total.toFixed(2);

  console.log(`Final amount: ₹${finalAmount}`);
}