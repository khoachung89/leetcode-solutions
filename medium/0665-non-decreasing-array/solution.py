from typing import List


class Solution:
    def checkPossibility(self, nums: List[int]) -> bool:
        changed = False
        prev = nums[0]  # value of the previous element after any fix
        for i in range(1, len(nums)):
            if nums[i] >= prev:
                prev = nums[i]
                continue
            # Drop at i: one change is allowed.
            if changed:
                return False
            changed = True
            # Prefer lowering nums[i-1] to nums[i] (keeps the path low), which works when
            # nums[i-2] <= nums[i]. Otherwise raise nums[i] to prev, so prev stays as is.
            if i < 2 or nums[i - 2] <= nums[i]:
                prev = nums[i]
        return True
