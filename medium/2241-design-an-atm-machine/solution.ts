const NOTES = [20, 50, 100, 200, 500];

export class ATM {
  private count: number[] = [0, 0, 0, 0, 0];

  deposit(banknotesCount: number[]): void {
    for (let i = 0; i < 5; i++) this.count[i] += banknotesCount[i];
  }

  withdraw(amount: number): number[] {
    const take = [0, 0, 0, 0, 0];
    // the machine always prefers larger notes; plan first, commit only if the plan is exact
    for (let i = 4; i >= 0; i--) {
      take[i] = Math.min(this.count[i], Math.floor(amount / NOTES[i]));
      amount -= take[i] * NOTES[i];
    }
    if (amount !== 0) return [-1];
    for (let i = 0; i < 5; i++) this.count[i] -= take[i];
    return take;
  }
}
