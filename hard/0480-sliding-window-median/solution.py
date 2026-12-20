import heapq
from collections import defaultdict
from typing import List


class Solution:
    def medianSlidingWindow(self, nums: List[int], k: int) -> List[float]:
        # low: max-heap (negated) with the smaller half, high: min-heap with the larger half.
        # Removed values stay inside the heaps until they reach a top ("lazy deletion");
        # low_size / high_size count only the live values.
        low, high = [], []
        delayed = defaultdict(int)
        sizes = [0, 0]  # live values in low, high

        def prune_low():
            while low and delayed[-low[0]]:
                delayed[-low[0]] -= 1
                heapq.heappop(low)

        def prune_high():
            while high and delayed[high[0]]:
                delayed[high[0]] -= 1
                heapq.heappop(high)

        def rebalance():
            # Keep live sizes equal, or low one larger.
            if sizes[0] > sizes[1] + 1:
                heapq.heappush(high, -heapq.heappop(low))
                sizes[0] -= 1
                sizes[1] += 1
                prune_low()
            elif sizes[0] < sizes[1]:
                heapq.heappush(low, -heapq.heappop(high))
                sizes[0] += 1
                sizes[1] -= 1
                prune_high()

        def add(x):
            if not low or x <= -low[0]:
                heapq.heappush(low, -x)
                sizes[0] += 1
            else:
                heapq.heappush(high, x)
                sizes[1] += 1
            rebalance()

        def remove(x):
            delayed[x] += 1
            if x <= -low[0]:
                sizes[0] -= 1
                if x == -low[0]:
                    prune_low()
            else:
                sizes[1] -= 1
                if high and x == high[0]:
                    prune_high()
            rebalance()

        def median():
            if k % 2:
                return float(-low[0])
            return (-low[0] + high[0]) / 2

        result = []
        for i, x in enumerate(nums):
            add(x)
            if i >= k:
                remove(nums[i - k])
            if i >= k - 1:
                result.append(median())
        return result
