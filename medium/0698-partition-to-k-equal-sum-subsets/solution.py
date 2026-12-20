from typing import List


class Solution:
    def canPartitionKSubsets(self, nums: List[int], k: int) -> bool:
        total = sum(nums)
        if total % k:
            return False
        target = total // k
        nums = sorted(nums)
        if nums[-1] > target:
            return False
        n = len(nums)
        # fill[mask]: with the numbers in mask placed (buckets filled in order),
        # how full the current bucket is; -1 = this set cannot be reached.
        # The value is fixed by the set alone: sum(mask) % target.
        fill = [-1] * (1 << n)
        fill[0] = 0
        for mask in range(1 << n):
            if fill[mask] < 0:
                continue
            room = target - fill[mask]
            for i in range(n):
                if mask >> i & 1:
                    continue
                if nums[i] > room:
                    break  # sorted: every later number is too big as well
                nxt = mask | 1 << i
                if fill[nxt] < 0:
                    fill[nxt] = (fill[mask] + nums[i]) % target  # full bucket wraps to 0
        return fill[(1 << n) - 1] == 0
