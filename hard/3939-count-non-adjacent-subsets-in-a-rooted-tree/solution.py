from typing import List

MOD = 10**9 + 7


class Solution:
    def countValidSubsets(self, parent: List[int], nums: List[int], k: int) -> int:
        n = len(parent)
        # out[v][r] / inn[v][r]: subsets of v's subtree with sum % k == r,
        # with v left out / taken (the empty set counts in out[v][0])
        out = [None] * n
        inn = [None] * n
        for v in range(n):
            out[v] = [0] * k
            out[v][0] = 1
            inn[v] = [0] * k
            inn[v][nums[v] % k] = 1

        def combine(a, b):  # cyclic convolution modulo k
            res = [0] * k
            for r, x in enumerate(a):
                if x:
                    rot = b[k - r:] + b[:k - r]  # rot[t] = b[(t - r) % k]
                    res = [u + x * w for u, w in zip(res, rot)]
            return [u % MOD for u in res]

        # parent[i] < i, so going from n - 1 down finishes every child before its parent
        for c in range(n - 1, 0, -1):
            p = parent[c]
            either = [(x + y) % MOD for x, y in zip(out[c], inn[c])]
            out[p] = combine(out[p], either)   # p left out: child free
            inn[p] = combine(inn[p], out[c])   # p taken: child must be left out
            out[c] = inn[c] = None
        return (out[0][0] + inn[0][0] - 1) % MOD  # drop the empty set
