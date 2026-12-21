from typing import List


class Solution:
    def maxScore(self, nums1: List[int], nums2: List[int], k: int) -> int:
        n, m = len(nums1), len(nums2)
        NEG = float("-inf")
        # prev[i][j]: best score with t-1 pairs among nums1[:i] and nums2[:j]
        prev = [[0] * (m + 1) for _ in range(n + 1)]
        for _ in range(k):
            cur = [[NEG] * (m + 1) for _ in range(n + 1)]
            for i in range(1, n + 1):
                a = nums1[i - 1]
                row, up, diag = cur[i], cur[i - 1], prev[i - 1]
                for j in range(1, m + 1):
                    best = up[j]
                    if row[j - 1] > best:
                        best = row[j - 1]
                    if diag[j - 1] != NEG:
                        cand = diag[j - 1] + a * nums2[j - 1]
                        if cand > best:
                            best = cand
                    row[j] = best
            prev = cur
        return prev[n][m]
