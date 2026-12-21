from typing import List


class Solution:
    def minChanges(self, nums: List[int], k: int) -> int:
        n = len(nums)
        diff = [0] * (k + 2)  # diff[x] changes the cost of target difference x onwards
        for i in range(n // 2):
            a, b = nums[i], nums[n - 1 - i]
            if a > b:
                a, b = b, a
            d = b - a
            reach = max(b, k - a)  # largest difference one change can create
            diff[0] += 1           # one change for every X in [0, reach] ...
            diff[reach + 1] += 1   # ... two changes beyond it
            diff[d] -= 1           # no change at X = d
            diff[d + 1] += 1
        best, cur = n, 0
        for x in range(k + 1):
            cur += diff[x]
            best = min(best, cur)
        return best
