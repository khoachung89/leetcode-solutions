from math import gcd


class Solution:
    def minimizeSet(self, divisor1: int, divisor2: int, uniqueCnt1: int, uniqueCnt2: int) -> int:
        lcm = divisor1 // gcd(divisor1, divisor2) * divisor2

        def enough(x: int) -> bool:
            # numbers in 1..x usable by arr1, by arr2, and by at least one of them
            return (x - x // divisor1 >= uniqueCnt1
                    and x - x // divisor2 >= uniqueCnt2
                    and x - x // lcm >= uniqueCnt1 + uniqueCnt2)

        lo, hi = 1, 2 * (uniqueCnt1 + uniqueCnt2)  # hi is always enough
        while lo < hi:
            mid = (lo + hi) // 2
            if enough(mid):
                hi = mid
            else:
                lo = mid + 1
        return lo
