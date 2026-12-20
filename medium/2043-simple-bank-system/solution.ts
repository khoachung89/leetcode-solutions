export class Bank {
  private balance: number[]; // account i + 1 lives at index i

  constructor(balance: number[]) {
    this.balance = balance;
  }

  private valid(account: number): boolean {
    return account >= 1 && account <= this.balance.length;
  }

  transfer(account1: number, account2: number, money: number): boolean {
    if (!this.valid(account1) || !this.valid(account2)) return false;
    if (this.balance[account1 - 1] < money) return false;
    this.balance[account1 - 1] -= money;
    this.balance[account2 - 1] += money;
    return true;
  }

  deposit(account: number, money: number): boolean {
    if (!this.valid(account)) return false;
    this.balance[account - 1] += money;
    return true;
  }

  withdraw(account: number, money: number): boolean {
    if (!this.valid(account) || this.balance[account - 1] < money) return false;
    this.balance[account - 1] -= money;
    return true;
  }
}
