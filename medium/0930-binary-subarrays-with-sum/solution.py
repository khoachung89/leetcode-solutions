from typing import List


class Solution:
    def numSubarraysWithSum(self, nums: List[int], goal: int) -> int:
        # count[p] = how many prefixes seen so far have sum p
        count = [0] * (len(nums) + 2)
        count[0] = 1
        prefix = 0
        result = 0
        for x in nums:
            prefix += x
            need = prefix - goal  # an earlier prefix with this sum closes a subarray summing to goal
            if need >= 0:
                result += count[need]
            count[prefix] += 1
        return result
