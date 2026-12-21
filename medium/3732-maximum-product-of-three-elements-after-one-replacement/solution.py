from typing import List


class Solution:
    def maxProduct(self, nums: List[int]) -> int:
        # the replaced element becomes +-100000, the other two are the
        # largest absolute values
        a = b = 0
        for x in nums:
            v = abs(x)
            if v > a:
                a, b = v, a
            elif v > b:
                b = v
        return a * b * 100000
