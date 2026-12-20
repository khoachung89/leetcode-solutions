from collections import defaultdict


class TimeMap:
    def __init__(self):
        # key -> parallel lists of timestamps (strictly increasing, as set calls guarantee) and values
        self.times = defaultdict(list)
        self.vals = defaultdict(list)

    def set(self, key: str, value: str, timestamp: int) -> None:
        self.times[key].append(timestamp)
        self.vals[key].append(value)

    def get(self, key: str, timestamp: int) -> str:
        times = self.times.get(key)
        if not times:
            return ""
        # Binary search for the last stored timestamp <= timestamp.
        lo, hi = 0, len(times)
        while lo < hi:
            mid = (lo + hi) // 2
            if times[mid] <= timestamp:
                lo = mid + 1
            else:
                hi = mid
        return self.vals[key][lo - 1] if lo > 0 else ""
