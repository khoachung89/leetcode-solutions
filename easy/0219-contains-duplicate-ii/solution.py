from typing import List


class Solution:
    def containsNearbyDuplicate(self, nums: List[int], k: int) -> bool:
        last = {}  # value -> latest index where it was seen
        for i, x in enumerate(nums):
            if x in last and i - last[x] <= k:
                return True
            last[x] = i  # the latest index is the closest one for every later position
        return False
