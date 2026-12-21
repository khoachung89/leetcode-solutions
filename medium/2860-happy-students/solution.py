from typing import List


class Solution:
    def countWays(self, nums: List[int]) -> int:
        a = sorted(nums)
        n = len(a)
        ways = 0
        # Pick k students: they must be the k smallest values (a[0..k-1]).
        for k in range(n + 1):
            chosen_ok = k == 0 or a[k - 1] < k   # every chosen student needs k > nums
            rest_ok = k == n or a[k] > k         # every other student needs k < nums
            if chosen_ok and rest_ok:
                ways += 1
        return ways
