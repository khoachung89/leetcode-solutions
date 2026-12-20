from typing import List


class Solution:
    def stoneGameVIII(self, stones: List[int]) -> int:
        n = len(stones)
        prefix = [0] * n
        prefix[0] = stones[0]
        for i in range(1, n):
            prefix[i] = prefix[i - 1] + stones[i]
        # best = best score difference for the player to move when the next merge
        # may end at any index >= i; ending at the last index is always allowed.
        best = prefix[n - 1]
        for i in range(n - 2, 0, -1):
            # end the merge at i (gain prefix[i], opponent then gets best) or later
            best = max(best, prefix[i] - best)
        return best
