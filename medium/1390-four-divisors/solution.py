from typing import List


class Solution:
    def sumFourDivisors(self, nums: List[int]) -> int:
        total = 0
        for n in nums:
            count = 0
            s = 0
            d = 1
            while d * d <= n:
                if n % d == 0:
                    other = n // d
                    if other == d:
                        count += 1
                        s += d
                    else:
                        count += 2
                        s += d + other
                    if count > 4:
                        break  # too many divisors already
                d += 1
            if count == 4:
                total += s
        return total
