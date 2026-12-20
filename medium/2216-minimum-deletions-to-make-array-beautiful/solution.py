from typing import List


class Solution:
    def minDeletion(self, nums: List[int]) -> int:
        deleted = 0
        n = len(nums)
        for i in range(n - 1):
            # i - deleted is the index this element would take in the kept array.
            if (i - deleted) % 2 == 0 and nums[i] == nums[i + 1]:
                deleted += 1
        # The kept array must have even length.
        if (n - deleted) % 2 == 1:
            deleted += 1
        return deleted
