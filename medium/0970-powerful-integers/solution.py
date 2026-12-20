from typing import List


class Solution:
    def powerfulIntegers(self, x: int, y: int, bound: int) -> List[int]:
        # Powers of a base >= 2 up to bound are only about log2(bound) many;
        # a base of 1 has the single power 1.
        found = set()
        a = 1
        while a <= bound:
            b = 1
            while a + b <= bound:
                found.add(a + b)
                if y == 1:
                    break
                b *= y
            if x == 1:
                break
            a *= x
        return list(found)
