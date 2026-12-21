from typing import List


class Solution:
    def minOperations(self, nums: List[int], k: int) -> int:
        # removing the smallest each time removes exactly the values below k
        return sum(1 for x in nums if x < k)
