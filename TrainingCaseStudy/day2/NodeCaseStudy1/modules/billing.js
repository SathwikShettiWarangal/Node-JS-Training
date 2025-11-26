const PRICE_PER_KB = 1.2;

function calculateBill(user) {
  return user.files.reduce((total, file) => total + file.size * PRICE_PER_KB, 0);
}

function billingSummary(users) {
  return users.map(user => ({
    name: user.name,
    email: user.email,
    totalFiles: user.files.length,
    bill: parseFloat(calculateBill(user).toFixed(2))
  }));
}

module.exports = { calculateBill, billingSummary };
