import bisect


class MyCalendarThree:
    def __init__(self):
        # Sweep line: delta[t] = bookings starting at t minus bookings ending at t,
        # with the times t kept sorted in `times`.
        self.times = []
        self.delta = {}

    def _add(self, t: int, d: int) -> None:
        if t not in self.delta:
            bisect.insort(self.times, t)
            self.delta[t] = 0
        self.delta[t] += d

    def book(self, startTime: int, endTime: int) -> int:
        self._add(startTime, 1)
        self._add(endTime, -1)
        # Walk the times in order: the running sum is how many bookings cover that moment.
        best = running = 0
        for t in self.times:
            running += self.delta[t]
            best = max(best, running)
        return best
