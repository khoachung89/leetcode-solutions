export function averageWaitingTime(customers: number[][]): number {
  let clock = 0; // moment the chef becomes free
  let totalWait = 0;
  for (const [arrival, prep] of customers) {
    clock = Math.max(clock, arrival) + prep; // start when both chef and customer are ready
    totalWait += clock - arrival;
  }
  return totalWait / customers.length;
}
