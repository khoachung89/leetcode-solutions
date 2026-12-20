from typing import List


class Solution:
    def bestRotation(self, nums: List[int]) -> int:
        n = len(nums)
        diff = [0] * (n + 1)  # diff[k]: change in score when going from rotation k-1 to k

        def add(lo: int, hi: int) -> None:  # +1 to every rotation in [lo, hi]
            diff[lo] += 1
            diff[hi + 1] -= 1

        for i, v in enumerate(nums):
            # After rotating by k, nums[i] sits at index (i - k) mod n and scores when that index is >= v.
            # Those k form the cyclic range from (i + 1) mod n to (i - v) mod n.
            lo, hi = (i + 1) % n, (i - v) % n
            if lo <= hi:
                add(lo, hi)
            else:
                add(lo, n - 1)
                add(0, hi)
        best_k, best, score = 0, -1, 0
        for k in range(n):
            score += diff[k]
            if score > best:
                best_k, best = k, score
        return best_k
