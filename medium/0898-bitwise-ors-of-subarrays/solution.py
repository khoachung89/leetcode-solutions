from typing import List


class Solution:
    def subarrayBitwiseORs(self, arr: List[int]) -> int:
        seen = set()
        cur = set()  # OR values of all subarrays ending at the current index
        for x in arr:
            # Extending a subarray only adds bits, so there are at most ~30 distinct values here.
            cur = {y | x for y in cur}
            cur.add(x)
            seen |= cur
        return len(seen)
