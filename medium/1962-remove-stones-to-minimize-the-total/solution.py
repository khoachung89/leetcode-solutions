from typing import List


class Solution:
    def minStoneSum(self, piles: List[int], k: int) -> int:
        # bucket counts by pile size: always halve a pile of the largest size first
        top = max(piles)
        cnt = [0] * (top + 1)
        for p in piles:
            cnt[p] += 1
        v = top
        while v > 1 and k > 0:
            if cnt[v]:
                t = min(cnt[v], k)  # halve t piles of size v at once
                cnt[v] -= t
                cnt[v - v // 2] += t
                k -= t
                if cnt[v]:
                    continue
            v -= 1
        return sum(v * c for v, c in enumerate(cnt))
