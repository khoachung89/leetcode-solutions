from math import gcd
from typing import List


class Solution:
    def countBeautifulPairs(self, nums: List[int]) -> int:
        first = [0] * 10  # how many earlier numbers start with each digit
        ans = 0
        for x in nums:
            last = x % 10
            for d in range(1, 10):
                if first[d] and gcd(d, last) == 1:
                    ans += first[d]
            while x >= 10:
                x //= 10
            first[x] += 1
        return ans
