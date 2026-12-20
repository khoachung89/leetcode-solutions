from typing import List, Tuple


class Solution:
    def rangeSum(self, nums: List[int], n: int, left: int, right: int) -> int:
        MOD = 10**9 + 7
        # P[i] = sum of nums[:i]; PP[i] = P[0] + ... + P[i - 1]
        P = [0] * (n + 1)
        for i, x in enumerate(nums):
            P[i + 1] = P[i] + x
        PP = [0] * (n + 2)
        for i in range(n + 1):
            PP[i + 1] = PP[i] + P[i]

        def count_and_sum(limit: int) -> Tuple[int, int]:
            """How many subarray sums are <= limit, and their total."""
            cnt = total = 0
            i = 0
            for j in range(n):  # subarrays ending at j, starting at i..j
                while P[j + 1] - P[i] > limit:
                    i += 1
                k = j - i + 1
                cnt += k
                total += k * P[j + 1] - (PP[j + 1] - PP[i])
            return cnt, total

        def smallest_sum(k: int) -> int:
            """Sum of the k smallest subarray sums."""
            if k == 0:
                return 0
            lo, hi = min(nums), P[n]
            while lo < hi:  # smallest value v with at least k sums <= v
                mid = (lo + hi) // 2
                if count_and_sum(mid)[0] >= k:
                    hi = mid
                else:
                    lo = mid + 1
            cnt, total = count_and_sum(lo)
            return total - (cnt - k) * lo  # drop the extra copies of lo

        return (smallest_sum(right) - smallest_sum(left - 1)) % MOD
