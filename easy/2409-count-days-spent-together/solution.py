class Solution:
    DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]

    def _day(self, date: str) -> int:
        month, day = int(date[:2]), int(date[3:])
        return sum(self.DAYS[: month - 1]) + day

    def countDaysTogether(self, arriveAlice: str, leaveAlice: str, arriveBob: str, leaveBob: str) -> int:
        start = max(self._day(arriveAlice), self._day(arriveBob))
        stop = min(self._day(leaveAlice), self._day(leaveBob))
        return max(0, stop - start + 1)
