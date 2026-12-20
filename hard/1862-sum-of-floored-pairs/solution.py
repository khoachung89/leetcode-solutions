from typing import List


class Solution:
    def sumOfFlooredPairs(self, nums: List[int]) -> int:
        MOD = 1_000_000_007
        top = max(nums)
        # prefix[v]: how many numbers are <= v
        prefix = [0] * (top + 1)
        for x in nums:
            prefix[x] += 1
        count = prefix[:]  # count[v]: how many numbers equal v
        for v in range(1, top + 1):
            prefix[v] += prefix[v - 1]
        total = 0
        for d in range(1, top + 1):
            if count[d] == 0:
                continue
            # numbers in [k*d, (k+1)*d - 1] give floor(x / d) = k
            k = 1
            while k * d <= top:
                lo, hi = k * d, min((k + 1) * d - 1, top)
                total += count[d] * k * (prefix[hi] - prefix[lo - 1])
                k += 1
            total %= MOD
        return total
