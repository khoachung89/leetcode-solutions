from typing import List

MOD = 10**9 + 7


class Solution:
    def totalBeauty(self, nums: List[int]) -> int:
        mx = max(nums)
        # divisors of every distinct value
        divs = {}
        for v in set(nums):
            ds = []
            d = 1
            while d * d <= v:
                if v % d == 0:
                    ds.append(d)
                    if d * d != v:
                        ds.append(v // d)
                d += 1
            divs[v] = ds
        # seq[d] = values divisible by d, divided by d, in array order
        seq = [[] for _ in range(mx + 1)]
        for v in nums:
            for d in divs[v]:
                seq[d].append(v // d)
        # cnt[d] = number of strictly increasing subsequences whose elements are all multiples of d
        cnt = [0] * (mx + 1)
        for d in range(1, mx + 1):
            s = seq[d]
            if not s:
                continue
            m = mx // d
            tree = [0] * (m + 1)
            total = 0
            for w in s:
                # number of increasing subsequences ending below w
                c, i = 1, w - 1
                while i > 0:
                    c += tree[i]
                    i -= i & -i
                c %= MOD
                total += c
                i = w
                while i <= m:
                    tree[i] = (tree[i] + c) % MOD
                    i += i & -i
            cnt[d] = total % MOD
        # exact[d] = subsequences whose GCD is exactly d (inclusion-exclusion from the top)
        exact = [0] * (mx + 1)
        ans = 0
        for d in range(mx, 0, -1):
            e = cnt[d]
            for k in range(2 * d, mx + 1, d):
                e -= exact[k]
            e %= MOD
            exact[d] = e
            ans = (ans + d * e) % MOD
        return ans
