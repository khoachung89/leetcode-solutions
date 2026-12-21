from typing import List


class Solution:
    def findGoodIntegers(self, n: int) -> List[int]:
        count = {}
        a = 1
        while 2 * a * a * a <= n:  # a <= b, so a^3 + b^3 >= 2a^3
            b = a
            while a ** 3 + b ** 3 <= n:
                x = a ** 3 + b ** 3
                count[x] = count.get(x, 0) + 1
                b += 1
            a += 1
        return sorted(x for x, c in count.items() if c >= 2)
