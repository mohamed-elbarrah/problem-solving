/*
Challenge 01 — E-commerce Shopping Cart
level: Beginner
 
1. Business case
  Imagine you are working on an e-commerce platform.

  Customers can browse products and add products to their shopping carts before placing an order.

  Your team needs you to build the shopping cart logic.
2. The problem
  Currently, the application has no shopping cart system.

  You need to create a system that allows customers to:
  - Add products to their cart.
  - Remove products from their cart.
  - Change product quantities.
  - Calculate the total price.

3. Your task
Create a Product class and a ShoppingCart class.

Product class

  Each product should have:
  - id
  - name
  - price


ShoppingCart class

  The shopping cart should have methods to:
    1. addProduct(product) — Add a product to the cart.
    2. removeProduct(productId) — Remove a product using its ID.
    3. updateQuantity(productId, quantity) — Change the quantity of a product.
    4. getTotal() — Calculate the total price.
    5. getItems() — Return all products in the cart with their quantities.
    4. Business rules
Your solution must handle these situations:
  - A customer cannot add a product with a negative price.
  - Adding the same product twice should increase its quantity instead of creating a duplicate item.
  - A product quantity must be greater than zero.
  - Removing a product that does not exist should not crash the application.
  - An empty cart should have a total of 0.

6. What you should think about
  Before writing code, consider these questions:
  1. What data should the Product class own?
  2. What data should the ShoppingCart class own?
  3. Should the cart directly expose its internal products array?
  4. Where should the quantity validation happen?
  5. Which class should be responsible for calculating the total?
*/

class Product {
  id: number;
  name: string;
  price: number;
  constructor(id: number, name: string, price: number) {
    this.id = id;
    this.name = name;
    this.price = price;

    if (price < 0 || Number.isNaN(price) || !Number.isFinite(price)) {
      throw new Error(`price must be a valid non negative number`);
    }
  }
}

interface CartItem {
  product: Product;
  quantity: number;
}

class ShoppingCart {
  private items: CartItem[] = [];

  addProduct(product: Product): void {
    const existingItem = this.items.find(
      (item) => item.product.id === product.id,
    );

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.items.push({ product: product, quantity: 1 });
    }
    // console.log(this.items);
  }

  removeProduct(productID: number): void {
    this.items = this.items.filter((item) => item.product.id !== productID);
    console.log(this.items);
  }

  updateQuantity(productID: number, quantity: number): boolean {
    if (quantity <= 0) {
      throw new Error(`the quantity must be greader then 0`);
    }

    const item = this.items.find((item) => item.product.id === productID);
    if (item) {
      item.quantity = quantity;
      return true;
    }

    return false;
  }

  getTotal(): number {
    let total = 0;

    this.items.forEach((item) => {
      total += item.product.price * item.quantity;
    });
    return total;
  }

  getItems(): CartItem[] {
    return this.items.map((item) => ({
      product: {
        id: item.product.id,
        name: item.product.name,
        price: item.product.price,
      },
      quantity: item.quantity,
    }));
  }
}

const laptop = new Product(1, "Laptop", 1000);
const mouse = new Product(2, "Mouse", 25);

const cart = new ShoppingCart();

cart.addProduct(laptop);
console.log(cart.removeProduct(1));
cart.addProduct(mouse);
cart.addProduct(mouse);
cart.addProduct(laptop);
cart.addProduct(laptop);

cart.updateQuantity(2, 1);

console.log(cart.getItems());
console.log(cart.getTotal());
