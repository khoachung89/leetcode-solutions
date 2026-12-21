from typing import List


class Solution:
    def longestSubarray(self, nums: List[int], k: int) -> int:
        n = len(nums)
        best = 0
        for left in range(n):
            total = 0
            doubled = set()  # residues of 2 * x for x in nums[left..right]
            for right in range(left, n):
                total += nums[right]
                doubled.add(2 * nums[right] % k)
                r = total % k
                if r == 0 or r in doubled:
                    best = max(best, right - left + 1)
        return best
