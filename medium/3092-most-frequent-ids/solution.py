import heapq
from typing import List


class Solution:
    def mostFrequentIDs(self, nums: List[int], freq: List[int]) -> List[int]:
        count = {}
        heap = []  # (-count, id); stale entries are skipped lazily
        ans = []
        for x, f in zip(nums, freq):
            c = count.get(x, 0) + f
            count[x] = c
            heapq.heappush(heap, (-c, x))
            # drop entries whose count no longer matches the live count
            while heap and -heap[0][0] != count[heap[0][1]]:
                heapq.heappop(heap)
            ans.append(-heap[0][0] if heap else 0)
        return ans
