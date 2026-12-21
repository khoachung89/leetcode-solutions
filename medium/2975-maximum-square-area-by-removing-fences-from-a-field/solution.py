from typing import List


class Solution:
    def maximizeSquareArea(self, m: int, n: int, hFences: List[int], vFences: List[int]) -> int:
        MOD = 10**9 + 7

        def gaps(fences: List[int], last: int) -> set:
            pos = sorted(fences + [1, last])
            return {pos[j] - pos[i] for i in range(len(pos)) for j in range(i + 1, len(pos))}

        horizontal = gaps(hFences, m)
        best = 0
        for g in gaps(vFences, n):
            if g in horizontal and g > best:
                best = g
        return best * best % MOD if best else -1
