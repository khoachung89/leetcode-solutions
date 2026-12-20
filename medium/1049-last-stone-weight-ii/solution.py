from typing import List


class Solution:
    def lastStoneWeightII(self, stones: List[int]) -> int:
        # Split stones into two groups; the answer is the smallest possible difference.
        total = sum(stones)
        half = total // 2
        can = [False] * (half + 1)  # can[s]: some subset sums to s
        can[0] = True
        for w in stones:
            for s in range(half, w - 1, -1):  # go downwards so each stone is used once
                if can[s - w]:
                    can[s] = True
        for s in range(half, -1, -1):
            if can[s]:
                return total - 2 * s
        return total
