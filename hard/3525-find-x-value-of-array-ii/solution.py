from typing import List


class Solution:
    def resultArray(self, nums: List[int], k: int, queries: List[List[int]]) -> List[int]:
        n = len(nums)
        size = 1
        while size < n:
            size *= 2
        # node = (product % k, cnt) where cnt[r] = prefixes of the segment with product % k == r
        identity = (1 % k, [0] * k)
        tree = [identity] * (2 * size)

        def leaf(v: int):
            cnt = [0] * k
            cnt[v % k] = 1
            return (v % k, cnt)

        def merge(a, b):
            pa, ca = a
            pb, cb = b
            cnt = ca[:]
            for r in range(k):
                if cb[r]:
                    cnt[pa * r % k] += cb[r]
            return (pa * pb % k, cnt)

        for i, v in enumerate(nums):
            tree[size + i] = leaf(v)
        for i in range(size - 1, 0, -1):
            tree[i] = merge(tree[2 * i], tree[2 * i + 1])

        answers = []
        for index, value, start, x in queries:
            i = size + index
            tree[i] = leaf(value)
            i //= 2
            while i:
                tree[i] = merge(tree[2 * i], tree[2 * i + 1])
                i //= 2
            # combine [start, n - 1] from left to right
            lo, hi = start + size, n - 1 + size + 1
            left_parts, right_parts = [], []
            while lo < hi:
                if lo & 1:
                    left_parts.append(tree[lo])
                    lo += 1
                if hi & 1:
                    hi -= 1
                    right_parts.append(tree[hi])
                lo //= 2
                hi //= 2
            acc = identity
            for part in left_parts + right_parts[::-1]:
                acc = merge(acc, part)
            answers.append(acc[1][x])
        return answers
