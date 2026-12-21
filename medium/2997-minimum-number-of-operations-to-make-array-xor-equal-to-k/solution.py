from typing import List


class Solution:
    def minOperations(self, nums: List[int], k: int) -> int:
        x = k
        for v in nums:
            x ^= v
        return bin(x).count("1")
