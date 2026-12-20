from typing import List


class Solution:
    def checkArithmeticSubarrays(self, nums: List[int], l: List[int], r: List[int]) -> List[bool]:
        def is_arithmetic(lo: int, hi: int) -> bool:
            k = hi - lo + 1
            seg = nums[lo:hi + 1]
            mn, mx = min(seg), max(seg)
            if mn == mx:
                return True
            if (mx - mn) % (k - 1):
                return False
            d = (mx - mn) // (k - 1)
            seen = set()
            for v in seg:
                # each value must sit exactly on a step of the progression, once
                if (v - mn) % d or v in seen:
                    return False
                seen.add(v)
            return True

        return [is_arithmetic(lo, hi) for lo, hi in zip(l, r)]
