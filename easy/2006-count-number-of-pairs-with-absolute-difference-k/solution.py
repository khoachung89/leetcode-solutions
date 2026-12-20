from typing import List


class Solution:
    def countKDifference(self, nums: List[int], k: int) -> int:
        count = {}  # value -> occurrences seen so far
        pairs = 0
        for x in nums:
            pairs += count.get(x - k, 0) + count.get(x + k, 0)
            count[x] = count.get(x, 0) + 1
        return pairs
