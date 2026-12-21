from typing import List


class Solution:
    def sumCounts(self, nums: List[int]) -> int:
        MOD = 10**9 + 7
        n = len(nums)
        # two Fenwick trees give range add and range sum over cnt[l],
        # the number of distinct values in nums[l..r] for the current right end r
        b1 = [0] * (n + 2)
        b2 = [0] * (n + 2)

        def update(tree, i, v):
            while i <= n:
                tree[i] += v
                i += i & -i

        def query(tree, i):
            res = 0
            while i > 0:
                res += tree[i]
                i -= i & -i
            return res

        def prefix(i):  # cnt[1] + ... + cnt[i] (1-based)
            return query(b1, i) * i - query(b2, i)

        def range_add(lo, hi):  # add 1 to cnt[lo..hi] (1-based)
            update(b1, lo, 1)
            update(b1, hi + 1, -1)
            update(b2, lo, lo - 1)
            update(b2, hi + 1, -hi)

        last = {}
        squares = 0  # sum of cnt[l]^2 over l <= r
        ans = 0
        for r, x in enumerate(nums, 1):
            p = last.get(x, 0)  # 1-based index of the previous x, 0 if none
            # left ends p+1..r gain one distinct value: (c+1)^2 - c^2 = 2c + 1
            s = prefix(r) - prefix(p)
            squares = (squares + 2 * s + (r - p)) % MOD
            range_add(p + 1, r)
            last[x] = r
            ans = (ans + squares) % MOD
        return ans
