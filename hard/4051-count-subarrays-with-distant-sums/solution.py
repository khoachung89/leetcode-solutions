from bisect import bisect_left, bisect_right
from typing import List


class Solution:
    def distantSubarrays(self, nums: List[int], goal: int, k: int) -> int:
        n = len(nums)
        if k == 0:
            return n * (n + 1) // 2  # every subarray is at distance >= 0
        prefix = [0]
        for x in nums:
            prefix.append(prefix[-1] + x)
        vals = sorted(set(prefix))
        m = len(vals)
        tree = [0] * (m + 1)

        def add(i: int) -> None:
            i += 1
            while i <= m:
                tree[i] += 1
                i += i & -i

        def below(i: int) -> int:  # how many inserted prefixes have rank < i
            s = 0
            while i > 0:
                s += tree[i]
                i -= i & -i
            return s

        high, low = goal + k, goal - k
        ans = inserted = 0
        for p in prefix:
            # earlier prefix q with p - q >= high, i.e. q <= p - high
            ans += below(bisect_right(vals, p - high))
            # earlier prefix q with p - q <= low, i.e. q >= p - low
            ans += inserted - below(bisect_left(vals, p - low))
            add(bisect_left(vals, p))
            inserted += 1
        return ans
