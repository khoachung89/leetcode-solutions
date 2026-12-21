import heapq
from typing import List


class Solution:
    def resultsArray(self, queries: List[List[int]], k: int) -> List[int]:
        # max-heap (negated values) holding the k smallest distances seen so far
        heap: List[int] = []
        result = []
        for x, y in queries:
            d = abs(x) + abs(y)
            if len(heap) < k:
                heapq.heappush(heap, -d)
            elif d < -heap[0]:
                heapq.heapreplace(heap, -d)
            result.append(-heap[0] if len(heap) == k else -1)
        return result
