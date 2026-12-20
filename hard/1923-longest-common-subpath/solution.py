from typing import List

# Two moduli below 2^26 so that a product of residues and the combined key both stay below 2^53.
M1, M2 = 67108859, 67108837
B1, B2 = 100003, 100019


class Solution:
    def longestCommonSubpath(self, n: int, paths: List[List[int]]) -> int:
        paths = sorted(paths, key=len)  # start from the shortest path: smallest candidate set

        def window_keys(path: List[int], length: int) -> set:
            p1, p2 = pow(B1, length, M1), pow(B2, length, M2)
            h1 = h2 = 0
            keys = set()
            for i, city in enumerate(path):
                h1 = (h1 * B1 + city) % M1
                h2 = (h2 * B2 + city) % M2
                if i >= length:
                    h1 = (h1 - path[i - length] * p1) % M1
                    h2 = (h2 - path[i - length] * p2) % M2
                if i >= length - 1:
                    keys.add(h1 * M2 + h2)
            return keys

        def common(length: int) -> bool:
            keys = window_keys(paths[0], length)
            for path in paths[1:]:
                keys &= window_keys(path, length)
                if not keys:
                    return False
            return True

        lo, hi = 0, len(paths[0])
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if common(mid):
                lo = mid
            else:
                hi = mid - 1
        return lo
