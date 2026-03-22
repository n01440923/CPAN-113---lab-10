// Inventory Management System
// This project uses classes, inheritance, and static methods
// to manage a store's inventory.

class Product {
  constructor(name, price, quantity) {
    this.name = name;
    this.price = price;
    this.quantity = quantity;
  }

  // Returns the total value of this product in stock
  getTotalValue() {
    return this.price * this.quantity;
  }

  // Returns a string showing product details
  toString() {
    return `Product: ${this.name}, Price: $${this.price.toFixed(2)}, Quantity: ${this.quantity}`;
  }
}