from typing import List


class Solution:
    def minInversionCount(self, nums: List[int], k: int) -> int:
        # compress values to ranks 1..m for a Fenwick tree
        ranks = {v: i + 1 for i, v in enumerate(sorted(set(nums)))}
        a = [ranks[v] for v in nums]
        m = len(ranks)
        tree = [0] * (m + 1)

        def update(i: int, delta: int) -> None:
            while i <= m:
                tree[i] += delta
                i += i & -i

        def query(i: int) -> int:  # how many window values have rank <= i
            s = 0
            while i > 0:
                s += tree[i]
                i -= i & -i
            return s

        inv = 0
        for j in range(k):
            inv += j - query(a[j])  # earlier values greater than a[j]
            update(a[j], 1)
        best = inv
        for j in range(k, len(a)):
            out = a[j - k]
            update(out, -1)
            inv -= query(out - 1)  # pairs (out, smaller later value) disappear
            inv += (k - 1) - query(a[j])  # pairs (greater earlier value, new value) appear
            update(a[j], 1)
            best = min(best, inv)
        return best
