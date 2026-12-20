from typing import List


class Solution:
    def isGood(self, nums: List[int]) -> bool:
        n = len(nums) - 1  # the only candidate for the largest value
        if n < 1:
            return False
        cnt = [0] * (n + 1)
        for x in nums:
            if x < 1 or x > n:
                return False
            cnt[x] += 1
        return all(cnt[v] == 1 for v in range(1, n)) and cnt[n] == 2
