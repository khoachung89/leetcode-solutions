from typing import List


class Solution:
    def divisibleGame(self, nums: List[int]) -> int:
        MOD = 10**9 + 7
        n = len(nums)
        # neg[i] = -(nums[0] + ... + nums[i-1]): the score if Bob took every element.
        neg = [0] * (n + 1)
        for i, v in enumerate(nums):
            neg[i + 1] = neg[i] - v

        # For every k > 1 that divides some element, the indexes of its multiples (increasing).
        positions = {}
        for i, v in enumerate(nums):
            d = 1
            while d * d <= v:
                if v % d == 0:
                    for k in {d, v // d}:
                        if k > 1:
                            positions.setdefault(k, []).append(i)
                d += 1

        # No k divides anything (all ones): Alice takes one element, k = 2.
        best, best_k = -min(nums), 2
        for k in sorted(positions):
            # A best range starts and ends on a multiple of k. With D = sum of the multiples
            # taken so far, range [p_i, p_j] scores neg[p_j+1] - neg[p_i] + 2 * (D_j - D_{i-1}).
            taken = 0
            best_start = float("-inf")
            value = float("-inf")
            for p in positions[k]:
                best_start = max(best_start, -neg[p] - 2 * taken)
                taken += nums[p]
                value = max(value, neg[p + 1] + 2 * taken + best_start)
            if value > best:
                best, best_k = value, k
        return best * best_k % MOD
