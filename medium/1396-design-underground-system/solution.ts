export class UndergroundSystem {
  // Card id -> [start station, check-in time] for passengers still travelling.
  private active = new Map<number, [string, number]>();
  // "start,end" -> [total travel time, number of trips]. Station names hold no commas.
  private stats = new Map<string, [number, number]>();

  checkIn(id: number, stationName: string, t: number): void {
    this.active.set(id, [stationName, t]);
  }

  checkOut(id: number, stationName: string, t: number): void {
    const [start, t0] = this.active.get(id)!;
    this.active.delete(id);
    const key = start + "," + stationName;
    const entry = this.stats.get(key) ?? [0, 0];
    entry[0] += t - t0;
    entry[1] += 1;
    this.stats.set(key, entry);
  }

  getAverageTime(startStation: string, endStation: string): number {
    const [total, count] = this.stats.get(startStation + "," + endStation)!;
    return total / count;
  }
}
