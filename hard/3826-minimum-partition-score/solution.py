from typing import List


class Solution:
    def minPartitionScore(self, nums: List[int], k: int) -> int:
        n = len(nums)
        pre = [0] * (n + 1)
        for i, x in enumerate(nums):
            pre[i + 1] = pre[i] + x

        def cost(p: int, i: int) -> int:  # value of the piece nums[p:i]
            s = pre[i] - pre[p]
            return s * (s + 1) // 2

        INF = float("inf")
        prev = [INF] * (n + 1)  # prev[i]: best score of nums[:i] in j - 1 pieces
        for i in range(1, n + 1):
            prev[i] = cost(0, i)

        for j in range(2, k + 1):
            cur = [INF] * (n + 1)

            # Divide and conquer: the best split point opt(i) never moves left as i grows.
            def solve(lo: int, hi: int, optlo: int, opthi: int) -> None:
                if lo > hi:
                    return
                mid = (lo + hi) // 2
                best, arg = INF, optlo
                for p in range(optlo, min(mid - 1, opthi) + 1):
                    v = prev[p] + cost(p, mid)
                    if v < best:
                        best, arg = v, p
                cur[mid] = best
                solve(lo, mid - 1, optlo, arg)
                solve(mid + 1, hi, arg, opthi)

            solve(j, n, j - 1, n - 1)
            prev = cur
        return prev[n]
