from typing import List


class Solution:
    def maximumBeauty(self, flowers: List[int], newFlowers: int, target: int, full: int, partial: int) -> int:
        # Flowers beyond target never matter, so cap them, then sort.
        a = sorted(min(f, target) for f in flowers)
        n = len(a)
        if a[0] == target:  # every garden is already complete
            return n * full
        prefix = [0] * (n + 1)
        for i, v in enumerate(a):
            prefix[i + 1] = prefix[i] + v

        # Gardens a[i..n-1] will be complete, a[0..i-1] stay incomplete.
        # Start with i = number of gardens that are not complete yet.
        i = n
        while a[i - 1] == target:
            i -= 1
        rem = newFlowers
        best = 0
        while i >= 0:
            if rem < 0:
                break
            if i == 0:
                best = max(best, n * full)
                break
            # Largest j <= i such that the j smallest can all be lifted to a[j-1].
            lo, hi = 1, i
            while lo < hi:
                mid = (lo + hi + 1) // 2
                if a[mid - 1] * mid - prefix[mid] <= rem:
                    lo = mid
                else:
                    hi = mid - 1
            j = lo
            min_val = min((prefix[j] + rem) // j, target - 1)
            best = max(best, (n - i) * full + min_val * partial)
            # Make garden i-1 complete as well.
            rem -= target - a[i - 1]
            i -= 1
        return best
