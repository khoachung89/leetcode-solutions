from typing import List


class Solution:
    def minBitwiseArray(self, nums: List[int]) -> List[int]:
        ans = []
        for p in nums:
            if p % 2 == 0:
                # x | (x + 1) is always odd, so an even target is impossible.
                ans.append(-1)
                continue
            # Clear the highest bit of the run of trailing ones of p.
            t = 0
            while (p >> t) & 1:
                t += 1
            ans.append(p - (1 << (t - 1)))
        return ans
