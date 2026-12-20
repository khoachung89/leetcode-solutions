import heapq
from typing import List


class Solution:
    def minInterval(self, intervals: List[List[int]], queries: List[int]) -> List[int]:
        intervals = sorted(intervals)  # by left end
        order = sorted(range(len(queries)), key=lambda q: queries[q])
        ans = [-1] * len(queries)
        heap = []  # (size, right) of intervals that started at or before the query
        i = 0
        for q in order:
            x = queries[q]
            while i < len(intervals) and intervals[i][0] <= x:
                left, right = intervals[i]
                heapq.heappush(heap, (right - left + 1, right))
                i += 1
            while heap and heap[0][1] < x:  # ended before x: useless now and later
                heapq.heappop(heap)
            if heap:
                ans[q] = heap[0][0]
        return ans
