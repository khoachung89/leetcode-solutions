from typing import List


class Solution:
    def maxProduct(self, nums: List[int]) -> int:
        bits = max(nums).bit_length()
        size = 1 << bits
        full = size - 1
        # best[mask] = largest value of nums whose bits all lie inside mask (0 if none)
        best = [0] * size
        for x in nums:
            if x > best[x]:
                best[x] = x
        step = 1
        while step < size:
            for start in range(0, size, 2 * step):
                hi = start + step
                best[hi:hi + step] = map(max, best[hi:hi + step], best[start:hi])
            step *= 2
        ans = 0
        for x in nums:
            ans = max(ans, x * best[full ^ x])
        return ans
