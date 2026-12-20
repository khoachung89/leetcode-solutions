from typing import List


class Solution:
    def minSumOfLengths(self, arr: List[int], target: int) -> int:
        n = len(arr)
        INF = float("inf")
        best = [INF] * n  # best[i]: shortest window with sum target ending at or before i
        ans = INF
        left = 0
        total = 0
        for right, x in enumerate(arr):
            total += x
            while total > target:  # all values are positive, so shrinking only lowers the sum
                total -= arr[left]
                left += 1
            cur = INF
            if total == target:
                cur = right - left + 1
                if left > 0 and best[left - 1] < INF:
                    ans = min(ans, cur + best[left - 1])  # pair with the best window that ends before left
            best[right] = min(best[right - 1] if right else INF, cur)
        return -1 if ans == INF else ans
