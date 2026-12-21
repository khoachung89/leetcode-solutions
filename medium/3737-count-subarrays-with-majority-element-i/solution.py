from typing import List


class Solution:
    def countMajoritySubarrays(self, nums: List[int], target: int) -> int:
        n = len(nums)
        ans = 0
        for i in range(n):
            hits = 0
            for j in range(i, n):
                if nums[j] == target:
                    hits += 1
                # majority: strictly more than half of the j - i + 1 elements
                if 2 * hits > j - i + 1:
                    ans += 1
        return ans
