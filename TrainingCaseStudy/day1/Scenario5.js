class ValidationError extends Error {}

class FoodItem {
  constructor(name, price, category = "Regular") {
    if (!name || isNaN(price) || price <= 0)
      throw new ValidationError("Invalid food item");
    this.name = name;
    this.price = Number(price);
    this.category = category;
  }
  getTotalPrice() {
    return this.price;
  }
}

class PremiumFoodItem extends FoodItem {
  constructor(name, price, category, extraFee = 0) {
    super(name, price, category);
    this.extraFee = Number(extraFee);
  }
  getTotalPrice() {
    return super.getTotalPrice() + this.extraFee;
  }
}

class Cart {
  constructor() {
    this.items = [];
  }
  addItems(...items) {
    this.items.push(...items);
  }
  calculateTotal = () =>
    this.items.reduce((sum, i) => sum + i.getTotalPrice(), 0);
}

const discount = (percent) => (total) => total - (total * percent) / 100;

function generateBill(cart, discountPercent) {
  const total = cart.calculateTotal();
  const final = discount(discountPercent)(total);
  setTimeout(() => {
    console.log("Items:", cart.items.map((i) => i.name).join(", "));
    console.log("Original:", total, "Discounted:", final);
  }, 1000);
}

const cart = new Cart();
cart.addItems(
  new FoodItem("Burger", 120),
  new PremiumFoodItem("Pizza", 250, "Fast Food", 50),
  new FoodItem("Salad", 100)
);

generateBill(cart, 10);
