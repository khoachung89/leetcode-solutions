from typing import List


class Solution:
    def maxSumOfThreeSubarrays(self, nums: List[int], k: int) -> List[int]:
        # w[i]: sum of the window of length k that starts at i.
        m = len(nums) - k + 1
        w = [0] * m
        s = sum(nums[:k])
        w[0] = s
        for i in range(1, m):
            s += nums[i + k - 1] - nums[i - 1]
            w[i] = s

        # left[i]: start of the best window in w[0..i] (smallest start on ties).
        left = [0] * m
        for i in range(1, m):
            left[i] = i if w[i] > w[left[i - 1]] else left[i - 1]
        # right[i]: start of the best window in w[i..m-1] (smallest start on ties).
        right = [m - 1] * m
        for i in range(m - 2, -1, -1):
            right[i] = i if w[i] >= w[right[i + 1]] else right[i + 1]

        best = None
        best_sum = -1
        for j in range(k, m - k):  # middle window, leaving room on both sides
            a, c = left[j - k], right[j + k]
            total = w[a] + w[j] + w[c]
            if total > best_sum:  # strict: keeps the lexicographically smallest answer
                best_sum = total
                best = [a, j, c]
        return best
