from typing import List


class Solution:
    def countStableSubarrays(self, nums: List[int], queries: List[List[int]]) -> List[int]:
        n = len(nums)
        # start[j]: first index of the maximal non-decreasing run holding j
        # end[j]:   last index of that run
        start = [0] * n
        end = [n - 1] * n
        for j in range(1, n):
            start[j] = start[j - 1] if nums[j - 1] <= nums[j] else j
        for j in range(n - 2, -1, -1):
            end[j] = end[j + 1] if nums[j] <= nums[j + 1] else j
        # pre[j]: sum over i < j of (i - start[i] + 1) = stable subarrays ending at i
        pre = [0] * (n + 1)
        for j in range(n):
            pre[j + 1] = pre[j] + (j - start[j] + 1)
        ans = []
        for l, r in queries:
            # inside [l, r] the run holding l is cut at l; later runs are whole
            m = min(r, end[l])
            length = m - l + 1
            ans.append(length * (length + 1) // 2 + pre[r + 1] - pre[m + 1])
        return ans
