from typing import List


class Solution:
    def specialArray(self, nums: List[int]) -> int:
        n = len(nums)
        # count[v] = how many values equal v, with every value above n lumped into count[n].
        count = [0] * (n + 1)
        for v in nums:
            count[min(v, n)] += 1
        at_least = 0  # how many values are >= x
        for x in range(n, -1, -1):
            at_least += count[x]
            if at_least == x:
                return x
        return -1
