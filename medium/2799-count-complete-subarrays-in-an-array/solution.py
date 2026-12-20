from collections import defaultdict
from typing import List


class Solution:
    def countCompleteSubarrays(self, nums: List[int]) -> int:
        total = len(set(nums))
        cnt = defaultdict(int)
        have = 0  # distinct values inside the window nums[left..right]
        left = 0
        result = 0
        for x in nums:
            cnt[x] += 1
            if cnt[x] == 1:
                have += 1
            # Shrink while the window still holds every distinct value.
            while have == total:
                y = nums[left]
                cnt[y] -= 1
                if cnt[y] == 0:
                    have -= 1
                left += 1
            # Every start in 0..left-1 gives a complete subarray ending here.
            result += left
        return result
