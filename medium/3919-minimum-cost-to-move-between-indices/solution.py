from typing import List


class Solution:
    def minCost(self, nums: List[int], queries: List[List[int]]) -> List[int]:
        n = len(nums)
        # closest[i]: the adjacent index with the smaller gap (ties go to i - 1)
        closest = [0] * n
        for i in range(n):
            if i == 0:
                closest[i] = 1
            elif i == n - 1:
                closest[i] = n - 2
            else:
                left = nums[i] - nums[i - 1]
                right = nums[i + 1] - nums[i]
                closest[i] = i - 1 if left <= right else i + 1
        # right[i]: prefix cost of crossing gaps 0..i-1 to the right; left[i] likewise to the left
        right = [0] * n
        left = [0] * n
        for i in range(n - 1):
            gap = nums[i + 1] - nums[i]
            right[i + 1] = right[i] + (1 if closest[i] == i + 1 else gap)
            left[i + 1] = left[i] + (1 if closest[i + 1] == i else gap)
        ans = []
        for l, r in queries:
            if l <= r:
                ans.append(right[r] - right[l])
            else:
                ans.append(left[l] - left[r])
        return ans
