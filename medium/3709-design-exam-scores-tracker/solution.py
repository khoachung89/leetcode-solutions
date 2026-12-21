from bisect import bisect_left, bisect_right


class ExamTracker:
    def __init__(self):
        self.times = []
        self.prefix = [0]  # prefix[i] = sum of the first i scores

    def record(self, time: int, score: int) -> None:
        # times arrive in increasing order, so both lists stay sorted
        self.times.append(time)
        self.prefix.append(self.prefix[-1] + score)

    def totalScore(self, startTime: int, endTime: int) -> int:
        lo = bisect_left(self.times, startTime)  # first exam at or after startTime
        hi = bisect_right(self.times, endTime)  # first exam after endTime
        return self.prefix[hi] - self.prefix[lo] if lo < hi else 0
