class Bank {
  /**
   * @param {number[]} balance
   */
  constructor(balance) {
    this.balance = balance; // account i + 1 lives at index i
  }

  valid(account) {
    return account >= 1 && account <= this.balance.length;
  }

  transfer(account1, account2, money) {
    if (!this.valid(account1) || !this.valid(account2)) return false;
    if (this.balance[account1 - 1] < money) return false;
    this.balance[account1 - 1] -= money;
    this.balance[account2 - 1] += money;
    return true;
  }

  deposit(account, money) {
    if (!this.valid(account)) return false;
    this.balance[account - 1] += money;
    return true;
  }

  withdraw(account, money) {
    if (!this.valid(account) || this.balance[account - 1] < money) return false;
    this.balance[account - 1] -= money;
    return true;
  }
}

module.exports = { Bank };
