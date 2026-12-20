from collections import Counter
from typing import List


class Solution:
    def unequalTriplets(self, nums: List[int]) -> int:
        n = len(nums)
        result = 0
        before = 0  # how many elements belong to the groups already processed
        # Pick one element from an earlier group, one from this group and one
        # from a later group: every triplet of three different values is
        # counted exactly once, with its middle value as "this group".
        for c in Counter(nums).values():
            after = n - before - c
            result += before * c * after
            before += c
        return result
