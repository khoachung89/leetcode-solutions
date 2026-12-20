export function findDelayedArrivalTime(arrivalTime: number, delayedTime: number): number {
  // Hours wrap around a 24-hour clock.
  return (arrivalTime + delayedTime) % 24;
}
