import heapq
from typing import List


class Solution:
    def earliestActivationTimes(self, n: int, edges: List[List[int]], requiredSignals: List[int]) -> List[int]:
        out = [[] for _ in range(n)]
        for u, v, d in edges:
            out[u].append((v, d))
        ans = [-1] * n
        received = [0] * n
        ans[0] = 0
        heap = [(d, v) for v, d in out[0]]  # (arrival time, node)
        heapq.heapify(heap)
        while heap:
            t, v = heapq.heappop(heap)
            if ans[v] != -1:
                continue
            received[v] += 1
            # Arrivals pop in time order, so the required-th arrival is the activation time.
            if received[v] == requiredSignals[v]:
                ans[v] = t
                for w, d in out[v]:
                    if ans[w] == -1:
                        heapq.heappush(heap, (t + d, w))
        return ans
