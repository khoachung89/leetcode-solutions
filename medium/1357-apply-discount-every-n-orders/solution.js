class Cashier {
  /**
   * @param {number} n
   * @param {number} discount
   * @param {number[]} products
   * @param {number[]} prices
   */
  constructor(n, discount, products, prices) {
    this.n = n;
    this.discount = discount;
    this.price = new Map(); // product id -> unit price
    for (let i = 0; i < products.length; i++) this.price.set(products[i], prices[i]);
    this.count = 0; // customers served so far
  }

  /**
   * @param {number[]} product
   * @param {number[]} amount
   * @return {number}
   */
  getBill(product, amount) {
    this.count++;
    let bill = 0;
    for (let i = 0; i < product.length; i++) bill += this.price.get(product[i]) * amount[i];
    if (this.count % this.n === 0) return (bill * (100 - this.discount)) / 100; // every n-th customer
    return bill;
  }
}

module.exports = { Cashier };
