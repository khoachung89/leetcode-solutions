from typing import Dict, Tuple


class UndergroundSystem:
    def __init__(self):
        # Card id -> (start station, check-in time) for passengers still travelling.
        self.active: Dict[int, Tuple[str, int]] = {}
        # (start, end) -> [total travel time, number of trips].
        self.stats: Dict[Tuple[str, str], list] = {}

    def checkIn(self, id: int, stationName: str, t: int) -> None:
        self.active[id] = (stationName, t)

    def checkOut(self, id: int, stationName: str, t: int) -> None:
        start, t0 = self.active.pop(id)
        entry = self.stats.setdefault((start, stationName), [0, 0])
        entry[0] += t - t0
        entry[1] += 1

    def getAverageTime(self, startStation: str, endStation: str) -> float:
        total, count = self.stats[(startStation, endStation)]
        return total / count
