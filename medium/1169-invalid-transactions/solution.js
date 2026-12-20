/**
 * @param {string[]} transactions
 * @return {string[]}
 */
var invalidTransactions = function (transactions) {
  const parsed = [];
  const byName = new Map(); // name -> indexes of its transactions
  transactions.forEach((t, idx) => {
    const [name, time, amount, city] = t.split(",");
    parsed.push({ name, time: Number(time), amount: Number(amount), city });
    if (!byName.has(name)) byName.set(name, []);
    byName.get(name).push(idx);
  });
  const result = [];
  parsed.forEach((p, idx) => {
    let bad = p.amount > 1000;
    if (!bad) {
      for (const other of byName.get(p.name)) {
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
};

module.exports = { invalidTransactions };
