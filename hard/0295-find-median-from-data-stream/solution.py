import heapq


class MedianFinder:
    def __init__(self):
        self.low = []  # max-heap (values negated): the smaller half
        self.high = []  # min-heap: the larger half

    def addNum(self, num: int) -> None:
        # Pass num through the smaller half so the largest of it moves up,
        # then rebalance so low has the same size as high or one more.
        heapq.heappush(self.low, -num)
        heapq.heappush(self.high, -heapq.heappop(self.low))
        if len(self.high) > len(self.low):
            heapq.heappush(self.low, -heapq.heappop(self.high))

    def findMedian(self) -> float:
        if len(self.low) > len(self.high):
            return float(-self.low[0])
        return (-self.low[0] + self.high[0]) / 2
