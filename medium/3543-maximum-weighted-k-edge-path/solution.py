from typing import List


class Solution:
    def maxWeight(self, n: int, edges: List[List[int]], k: int, t: int) -> int:
        mask = (1 << t) - 1  # only sums 0 .. t-1 matter
        # reach[v]: bit s set when some path with the current number of edges ends at v with weight s
        reach = [1] * n
        for _ in range(k):
            nxt = [0] * n
            for u, v, w in edges:
                if reach[u]:
                    nxt[v] |= (reach[u] << w) & mask
            reach = nxt
        best = -1
        for bits in reach:
            if bits:
                best = max(best, bits.bit_length() - 1)
        return best
