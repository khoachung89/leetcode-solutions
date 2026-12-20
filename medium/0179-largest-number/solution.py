from functools import cmp_to_key
from typing import List


class Solution:
    def largestNumber(self, nums: List[int]) -> str:
        parts = [str(x) for x in nums]

        # a goes before b when the concatenation a+b is larger than b+a.
        def compare(a: str, b: str) -> int:
            if a + b > b + a:
                return -1
            if a + b < b + a:
                return 1
            return 0

        parts.sort(key=cmp_to_key(compare))
        # All zeros: the biggest piece is "0", so the answer is a single "0".
        return "0" if parts[0] == "0" else "".join(parts)
