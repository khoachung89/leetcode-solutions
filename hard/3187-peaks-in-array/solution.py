from typing import List


class Solution:
    def countOfPeaks(self, nums: List[int], queries: List[List[int]]) -> List[int]:
        n = len(nums)
        tree = [0] * (n + 1)  # Fenwick tree over the 0/1 "is a peak" flags

        def add(i: int, delta: int) -> None:
            i += 1
            while i <= n:
                tree[i] += delta
                i += i & -i

        def prefix(i: int) -> int:  # number of peaks at indexes < i
            s = 0
            while i > 0:
                s += tree[i]
                i -= i & -i
            return s

        def is_peak(i: int) -> int:
            return int(0 < i < n - 1 and nums[i] > nums[i - 1] and nums[i] > nums[i + 1])

        peak = [is_peak(i) for i in range(n)]
        for i in range(n):
            if peak[i]:
                add(i, 1)

        ans = []
        for t, a, b in queries:
            if t == 1:
                # the ends of the subarray can never be peaks
                ans.append(prefix(b) - prefix(a + 1) if b - a >= 2 else 0)
            else:
                nums[a] = b
                for i in (a - 1, a, a + 1):
                    if 0 <= i < n:
                        p = is_peak(i)
                        if p != peak[i]:
                            add(i, p - peak[i])
                            peak[i] = p
        return ans
