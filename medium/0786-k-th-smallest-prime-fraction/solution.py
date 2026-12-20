from typing import List


class Solution:
    def kthSmallestPrimeFraction(self, arr: List[int], k: int) -> List[int]:
        n = len(arr)
        lo, hi = 0.0, 1.0
        while True:
            mid = (lo + hi) / 2
            # Count fractions arr[i]/arr[j] <= mid and keep the largest of them.
            count, p, q = 0, 0, 1
            j = 1
            for i in range(n - 1):
                while j < n and arr[i] > mid * arr[j]:
                    j += 1
                count += n - j
                if j < n and p * arr[j] < q * arr[i]:
                    p, q = arr[i], arr[j]
            if count == k:
                return [p, q]
            if count < k:
                lo = mid
            else:
                hi = mid
