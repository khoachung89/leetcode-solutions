from typing import List


class Solution:
    def minCost(self, nums: List[int]) -> int:
        n = len(nums)
        # State (i, j): nums[j] is the one element carried over and nums[i:] is untouched.
        # i is always odd: 1, 3, 5, ...  Find the last such i that is <= n.
        last = n if n % 2 == 1 else n - 1
        if last == n:
            nxt = nums[:]  # nothing left but the carried element
        else:
            nxt = [max(nums[j], nums[n - 1]) for j in range(n - 1)]
        i = last - 2
        while i >= 1:
            a, b = nums[i], nums[i + 1]
            cur = [0] * i
            for j in range(i):
                c = nums[j]
                cur[j] = min(
                    max(a, b) + nxt[j],        # remove nums[i], nums[i+1]; keep nums[j]
                    max(c, a) + nxt[i + 1],    # keep nums[i+1]
                    max(c, b) + nxt[i],        # keep nums[i]
                )
            nxt = cur
            i -= 2
        return nxt[0]
