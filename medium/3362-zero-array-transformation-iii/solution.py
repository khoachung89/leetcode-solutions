import heapq
from typing import List


class Solution:
    def maxRemoval(self, nums: List[int], queries: List[List[int]]) -> int:
        n = len(nums)
        queries = sorted(queries)          # by left end
        diff = [0] * (n + 1)
        heap = []                          # right ends (negated) of queries that have started
        power = 0                          # kept queries covering index i
        kept = 0
        q = 0
        for i in range(n):
            power += diff[i]
            while q < len(queries) and queries[q][0] <= i:
                heapq.heappush(heap, -queries[q][1])
                q += 1
            while power < nums[i]:
                if not heap or -heap[0] < i:
                    return -1              # nothing left that still covers i
                r = -heapq.heappop(heap)   # keep the one that reaches farthest
                power += 1
                diff[r + 1] -= 1
                kept += 1
        return len(queries) - kept
