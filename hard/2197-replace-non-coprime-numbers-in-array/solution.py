from math import gcd
from typing import List


class Solution:
    def replaceNonCoprimes(self, nums: List[int]) -> List[int]:
        stack = []
        for x in nums:
            # Merge x with the top while they share a factor; the merged value
            # may now clash with the element below, so keep checking.
            while stack:
                g = gcd(stack[-1], x)
                if g == 1:
                    break
                x = stack.pop() // g * x  # lcm
            stack.append(x)
        return stack
