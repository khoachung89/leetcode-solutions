from typing import List


class Solution:
    def maxFrequency(self, nums: List[int], k: int) -> int:
        base = nums.count(k)
        best_gain = 0
        for v in set(nums):
            if v == k:
                continue
            # Kadane: turning v into k inside a subarray gains +1 per v and loses -1 per k.
            cur = 0
            for x in nums:
                if x == v:
                    cur += 1
                elif x == k:
                    cur -= 1
                if cur < 0:
                    cur = 0
                if cur > best_gain:
                    best_gain = cur
        return base + best_gain
