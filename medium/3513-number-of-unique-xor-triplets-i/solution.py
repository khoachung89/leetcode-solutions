from typing import List


class Solution:
    def uniqueXorTriplets(self, nums: List[int]) -> int:
        n = len(nums)
        if n <= 2:
            return n
        # with 1..n (n >= 3) every value below the next power of two is reachable
        return 1 << n.bit_length()
