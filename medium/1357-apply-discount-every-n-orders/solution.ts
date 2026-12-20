export class Cashier {
  private price = new Map<number, number>(); // product id -> unit price
  private count = 0; // customers served so far

  constructor(private n: number, private discount: number, products: number[], prices: number[]) {
    for (let i = 0; i < products.length; i++) this.price.set(products[i], prices[i]);
  }

  getBill(product: number[], amount: number[]): number {
    this.count++;
    let bill = 0;
    for (let i = 0; i < product.length; i++) bill += this.price.get(product[i])! * amount[i];
    if (this.count % this.n === 0) return (bill * (100 - this.discount)) / 100; // every n-th customer
    return bill;
  }
}
