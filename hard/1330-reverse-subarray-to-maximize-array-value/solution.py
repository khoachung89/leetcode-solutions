from typing import List


class Solution:
    def maxValueAfterReverse(self, nums: List[int]) -> int:
        n = len(nums)
        base = 0
        for i in range(n - 1):
            base += abs(nums[i] - nums[i + 1])
        gain = 0
        # Reversal touching an end: only one boundary pair changes.
        for i in range(n - 1):
            a, b = nums[i], nums[i + 1]
            # reverse nums[0..i]: the pair (a, b) becomes (nums[0], b)
            gain = max(gain, abs(nums[0] - b) - abs(a - b))
            # reverse nums[i+1..n-1]: the pair (a, b) becomes (a, nums[n-1])
            gain = max(gain, abs(a - nums[n - 1]) - abs(a - b))
        # Reversal strictly inside: two boundary pairs change.
        # The best gain is 2 * (largest pair minimum - smallest pair maximum).
        max_of_mins = float("-inf")
        min_of_maxs = float("inf")
        for i in range(n - 1):
            a, b = nums[i], nums[i + 1]
            max_of_mins = max(max_of_mins, min(a, b))
            min_of_maxs = min(min_of_maxs, max(a, b))
        if n > 1:
            gain = max(gain, 2 * (max_of_mins - min_of_maxs))
        return base + gain
