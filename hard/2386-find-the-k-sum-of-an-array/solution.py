import heapq
from typing import List


class Solution:
    def kSum(self, nums: List[int], k: int) -> int:
        # The largest subsequence sum takes every positive number.
        max_sum = sum(x for x in nums if x > 0)
        # Any other subsequence = max_sum minus a "loss": dropping a positive or
        # adding a negative both cost |x|. So find the k-th smallest loss.
        costs = sorted(abs(x) for x in nums)
        loss = 0  # the 1st smallest loss is 0 (take nothing away)
        heap = [(costs[0], 0)]  # (loss, index of the last cost used)
        for _ in range(k - 1):
            loss, i = heapq.heappop(heap)
            if i + 1 < len(costs):
                heapq.heappush(heap, (loss + costs[i + 1], i + 1))            # also use i + 1
                heapq.heappush(heap, (loss - costs[i] + costs[i + 1], i + 1))  # swap i for i + 1
        return max_sum - loss
