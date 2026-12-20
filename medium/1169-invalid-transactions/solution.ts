interface Txn {
  name: string;
  time: number;
  amount: number;
  city: string;
}

export function invalidTransactions(transactions: string[]): string[] {
  const parsed: Txn[] = [];
  const byName = new Map<string, number[]>(); // name -> indexes of its transactions
  transactions.forEach((t, idx) => {
    const [name, time, amount, city] = t.split(",");
    parsed.push({ name, time: Number(time), amount: Number(amount), city });
    if (!byName.has(name)) byName.set(name, []);
    byName.get(name)!.push(idx);
  });
  const result: string[] = [];
  parsed.forEach((p, idx) => {
    let bad = p.amount > 1000;
    if (!bad) {
      for (const other of byName.get(p.name)!) {
        const q = parsed[other];
        if (q.city !== p.city && Math.abs(q.time - p.time) <= 60) {
          bad = true;
          break;
        }
      }
    }
    if (bad) result.push(transactions[idx]);
  });
  return result;
}
