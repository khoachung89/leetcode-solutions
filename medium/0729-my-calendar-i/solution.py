import bisect


class MyCalendar:
    def __init__(self):
        # Booked intervals [start, end), sorted by start and pairwise disjoint.
        self.starts = []
        self.ends = []

    def book(self, startTime: int, endTime: int) -> bool:
        i = bisect.bisect_right(self.starts, startTime)  # bookings before i start at or before startTime
        if i > 0 and self.ends[i - 1] > startTime:
            return False  # the previous booking runs into the new one
        if i < len(self.starts) and self.starts[i] < endTime:
            return False  # the next booking starts before the new one ends
        self.starts.insert(i, startTime)
        self.ends.insert(i, endTime)
        return True
