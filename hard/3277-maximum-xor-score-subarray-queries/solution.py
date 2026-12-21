from typing import List


class Solution:
    def maximumSubarrayXor(self, nums: List[int], queries: List[List[int]]) -> List[int]:
        n = len(nums)
        # queries grouped by their left end
        by_left = [[] for _ in range(n)]
        for qi, (l, r) in enumerate(queries):
            by_left[l].append((r, qi))

        # f[j]  = score of nums[i..j]   (score(i, j) = score(i, j-1) ^ score(i+1, j))
        # best[j] = max score over all subarrays inside nums[i..j]
        f = [0] * n
        best = [0] * n
        answer = [0] * len(queries)
        for i in range(n - 1, -1, -1):
            f[i] = nums[i]
            best[i] = nums[i]
            for j in range(i + 1, n):
                f[j] = f[j - 1] ^ f[j]  # f[j] still holds row i+1 before the update
                best[j] = max(f[j], best[j - 1], best[j])
            for r, qi in by_left[i]:
                answer[qi] = best[r]
        return answer
