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
