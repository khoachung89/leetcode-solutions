class MyCalendarTwo:
    def __init__(self):
        self.booked = []  # every accepted booking [start, end)
        self.overlaps = []  # stretches that are already booked twice

    def book(self, startTime: int, endTime: int) -> bool:
        # A third booking is created exactly when the new one meets a double-booked stretch.
        for s, e in self.overlaps:
            if s < endTime and startTime < e:
                return False
        # Accept: every overlap with an earlier booking becomes a new double-booked stretch.
        for s, e in self.booked:
            lo, hi = max(s, startTime), min(e, endTime)
            if lo < hi:
                self.overlaps.append((lo, hi))
        self.booked.append((startTime, endTime))
        return True
