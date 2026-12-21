from typing import List


class Solution:
    def beautifulSplits(self, nums: List[int]) -> int:
        n = len(nums)
        # z[i] = length of the longest common prefix of nums and nums[i:]
        z = [0] * n
        left = right = 0
        for i in range(1, n):
            if i < right:
                z[i] = min(right - i, z[i - left])
            while i + z[i] < n and nums[z[i]] == nums[i + z[i]]:
                z[i] += 1
            if i + z[i] > right:
                left, right = i, i + z[i]

        count = 0
        nxt = [0] * (n + 1)  # row i + 1 of the LCP table: nxt[j] = lcp(i + 1, j)
        for i in range(n - 1, 0, -1):
            cur = [0] * (n + 1)  # cur[j] = lcp(i, j) for j > i
            vi = nums[i]
            for j in range(n - 1, i, -1):
                if nums[j] == vi:
                    cur[j] = nxt[j + 1] + 1
            first_ok = z[i] >= i  # nums1 = nums[:i] is a prefix of nums[i:]
            for j in range(i + 1, n):
                length = j - i  # length of nums2 = nums[i:j]
                if (first_ok and length >= i) or (length <= n - j and cur[j] >= length):
                    count += 1
            nxt = cur
        return count
