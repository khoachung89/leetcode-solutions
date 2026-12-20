from typing import List


class Solution:
    def mostFrequent(self, nums: List[int], key: int) -> int:
        count = {}  # target -> times it directly follows key
        best, best_count = -1, 0
        for i in range(len(nums) - 1):
            if nums[i] == key:
                t = nums[i + 1]
                count[t] = count.get(t, 0) + 1
                if count[t] > best_count:
                    best, best_count = t, count[t]
        return best
