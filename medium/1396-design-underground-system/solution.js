class UndergroundSystem {
  constructor() {
    // Card id -> [start station, check-in time] for passengers still travelling.
    this.active = new Map();
    // "start,end" -> [total travel time, number of trips]. Station names hold no commas.
    this.stats = new Map();
  }

  checkIn(id, stationName, t) {
    this.active.set(id, [stationName, t]);
  }

  checkOut(id, stationName, t) {
    const [start, t0] = this.active.get(id);
    this.active.delete(id);
    const key = start + "," + stationName;
    const entry = this.stats.get(key) || [0, 0];
    entry[0] += t - t0;
    entry[1] += 1;
    this.stats.set(key, entry);
  }

  getAverageTime(startStation, endStation) {
    const [total, count] = this.stats.get(startStation + "," + endStation);
    return total / count;
  }
}

module.exports = { UndergroundSystem };
