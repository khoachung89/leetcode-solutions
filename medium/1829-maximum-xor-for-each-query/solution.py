from typing import List


class Solution:
    def getMaximumXor(self, nums: List[int], maximumBit: int) -> List[int]:
        mask = (1 << maximumBit) - 1
        total = 0
        for x in nums:
            total ^= x
        answer = []
        for x in reversed(nums):
            answer.append(total ^ mask)  # flip every low bit: the best k
            total ^= x  # drop the last element for the next query
        return answer
