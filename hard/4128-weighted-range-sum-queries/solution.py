from typing import List


class Solution:
    def rangeWeightedSum(self, nums: List[int], queries: List[List[int]]) -> List[int]:
        n = len(nums)
        plain = [0] * (n + 1)     # Fenwick tree of nums[i]
        weighted = [0] * (n + 1)  # Fenwick tree of i * nums[i]

        def add(tree, i, delta):
            i += 1
            while i <= n:
                tree[i] += delta
                i += i & -i

        def prefix(tree, i):  # sum over indexes 0..i-1
            s = 0
            while i > 0:
                s += tree[i]
                i -= i & -i
            return s

        a = list(nums)
        for i, v in enumerate(a):
            add(plain, i, v)
            add(weighted, i, i * v)
        ans = []
        for t, x, y in queries:
            if t == 1:
                delta = y - a[x]
                a[x] = y
                add(plain, x, delta)
                add(weighted, x, x * delta)
            else:
                s = prefix(plain, y + 1) - prefix(plain, x)
                w = prefix(weighted, y + 1) - prefix(weighted, x)
                # sum of (i - l + 1) * a[i] = sum of i * a[i] - (l - 1) * sum of a[i]
                ans.append(w - (x - 1) * s)
        return ans
