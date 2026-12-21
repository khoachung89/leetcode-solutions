from typing import List


class Solution:
    def incremovableSubarrayCount(self, nums: List[int]) -> int:
        n = len(nums)
        # i = last index of the longest strictly increasing prefix
        i = 0
        while i + 1 < n and nums[i] < nums[i + 1]:
            i += 1
        if i == n - 1:  # already increasing: every non-empty subarray works
            return n * (n + 1) // 2
        # removals that reach the end: the kept prefix is nums[0..l-1], l in 0..i+1
        total = i + 2
        # j = first kept index of a non-empty increasing suffix
        j = n - 1
        while True:
            # the prefix may only keep values smaller than nums[j]
            while i >= 0 and nums[i] >= nums[j]:
                i -= 1
            total += i + 2  # l in 0..i+1, removal is nums[l..j-1]
            if nums[j - 1] >= nums[j]:  # suffix cannot grow further left
                break
            j -= 1
        return total
