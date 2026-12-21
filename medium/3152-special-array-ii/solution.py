from typing import List


class Solution:
    def isArraySpecial(self, nums: List[int], queries: List[List[int]]) -> List[bool]:
        # bad[i] = number of indexes j in 1..i where nums[j-1] and nums[j] have the same parity
        bad = [0] * len(nums)
        for i in range(1, len(nums)):
            bad[i] = bad[i - 1] + ((nums[i] ^ nums[i - 1]) & 1 == 0)
        return [bad[r] == bad[l] for l, r in queries]
