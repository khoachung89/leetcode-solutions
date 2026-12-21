from bisect import bisect_left
from typing import List


class Solution:
    def maxBalancedSubsequenceSum(self, nums: List[int]) -> int:
        # Balanced: consecutive picks i < j need nums[i] - i <= nums[j] - j.
        keys = sorted(set(x - i for i, x in enumerate(nums)))
        m = len(keys)
        NEG = float("-inf")
        tree = [NEG] * (m + 1)  # Fenwick tree of prefix maxima over keys

        def query(pos: int) -> float:
            best = NEG
            while pos > 0:
                best = max(best, tree[pos])
                pos -= pos & -pos
            return best

        def update(pos: int, val: int) -> None:
            while pos <= m:
                if tree[pos] < val:
                    tree[pos] = val
                pos += pos & -pos

        answer = NEG
        for i, x in enumerate(nums):
            pos = bisect_left(keys, x - i) + 1
            # Best sum ending here: x alone, or x after the best compatible chain.
            cur = x + max(0, query(pos))
            update(pos, cur)
            answer = max(answer, cur)
        return int(answer)
