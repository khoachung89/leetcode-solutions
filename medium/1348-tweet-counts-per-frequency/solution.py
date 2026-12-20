from bisect import bisect_left, bisect_right, insort
from collections import defaultdict
from typing import List

CHUNK = {"minute": 60, "hour": 3600, "day": 86400}


class TweetCounts:
    def __init__(self):
        self.times = defaultdict(list)  # tweet name -> sorted list of times

    def recordTweet(self, tweetName: str, time: int) -> None:
        insort(self.times[tweetName], time)

    def getTweetCountsPerFrequency(self, freq: str, tweetName: str, startTime: int, endTime: int) -> List[int]:
        size = CHUNK[freq]
        counts = [0] * ((endTime - startTime) // size + 1)
        times = self.times.get(tweetName, [])
        # Binary search jumps straight to the tweets inside [startTime, endTime].
        lo = bisect_left(times, startTime)
        hi = bisect_right(times, endTime)
        for i in range(lo, hi):
            counts[(times[i] - startTime) // size] += 1
        return counts
