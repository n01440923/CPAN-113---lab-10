// Inventory Management System
// This project uses classes, inheritance, and static methods
// to manage a store's inventory.

// Base class for all products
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

  // Applies a discount to every product in the array
  static applyDiscount(products, discount) {
    products.forEach((product) => {
      product.price = product.price * (1 - discount);
    });
  }
}

// Subclass for perishable products
class PerishableProduct extends Product {
  constructor(name, price, quantity, expirationDate) {
    super(name, price, quantity);
    this.expirationDate = expirationDate;
  }

  // Overrides the Product method to include expiration date
  toString() {
    return `Product: ${this.name}, Price: $${this.price.toFixed(2)}, Quantity: ${this.quantity}, Expiration Date: ${this.expirationDate}`;
  }
}

// Store class to manage inventory
class Store {
  constructor() {
    this.inventory = [];
  }

  // Adds a product to the store inventory
  addProduct(product) {
    this.inventory.push(product);
  }

  // Returns total value of all products in inventory
  getInventoryValue() {
    return this.inventory.reduce((total, product) => {
      return total + product.getTotalValue();
    }, 0);
  }

  // Finds a product by name
  findProductByName(name) {
    const foundProduct = this.inventory.find((product) => {
      return product.name.toLowerCase() === name.toLowerCase();
    });

    return foundProduct || null;
  }
}

// -------------------- TESTING THE SYSTEM --------------------

// Creating 5 products, including 2 perishable products
const product1 = new Product("Apple", 2.5, 50);
const product2 = new Product("Bread", 3.0, 20);
const product3 = new Product("Rice", 10.0, 15);
const product4 = new PerishableProduct("Milk", 4.5, 10, "2026-04-01");
const product5 = new PerishableProduct("Yogurt", 2.75, 25, "2026-03-28");

// Creating a store object
const myStore = new Store();

// Adding all products to the store inventory
myStore.addProduct(product1);
myStore.addProduct(product2);
myStore.addProduct(product3);
myStore.addProduct(product4);
myStore.addProduct(product5);

console.log("----- INVENTORY BEFORE DISCOUNT -----");
myStore.inventory.forEach((product) => {
  console.log(product.toString());
});

console.log(
  "Total inventory value before discount: $" +
    myStore.getInventoryValue().toFixed(2)
);

Product.applyDiscount(myStore.inventory, 0.15);

console.log("----- INVENTORY AFTER 15% DISCOUNT -----");
myStore.inventory.forEach((product) => {
  console.log(product.toString());
});

console.log(
  "Total inventory value after discount: $" +
    myStore.getInventoryValue().toFixed(2)
);

const searchedProduct = myStore.findProductByName("Milk");

console.log("----- SEARCH RESULT -----");
if (searchedProduct) {
  console.log(searchedProduct.toString());
} else {
  console.log("Product not found.");
}