from typing import List


class Solution:
    def minOperations(self, nums: List[int], k: int, queries: List[List[int]]) -> List[int]:
        n = len(nums)
        # brk[i]: how many neighbours (j-1, j) with j <= i have different remainders mod k.
        brk = [0] * n
        for i in range(1, n):
            brk[i] = brk[i - 1] + (nums[i] % k != nums[i - 1] % k)

        vals = sorted(set(nums))
        m = len(vals)
        rank = {v: i for i, v in enumerate(vals)}

        # Persistent segment tree over value ranks; version i holds nums[:i].
        left, right, cnt, sm = [0], [0], [0], [0]  # node 0 is the empty tree

        def insert(prev, lo, hi, pos, v):
            node = len(cnt)
            left.append(left[prev])
            right.append(right[prev])
            cnt.append(cnt[prev] + 1)
            sm.append(sm[prev] + v)
            if lo < hi:
                mid = (lo + hi) // 2
                if pos <= mid:
                    left[node] = insert(left[prev], lo, mid, pos, v)
                else:
                    right[node] = insert(right[prev], mid + 1, hi, pos, v)
            return node

        roots = [0] * (n + 1)
        for i, x in enumerate(nums):
            roots[i + 1] = insert(roots[i], 0, m - 1, rank[x], x)

        res = []
        for l, r in queries:
            if brk[r] - brk[l] > 0:
                res.append(-1)
                continue
            size = r - l + 1
            a, b = roots[l], roots[r + 1]
            # Walk down to the median (the (size//2)-th smallest, 0-based), collecting
            # the count and sum of everything strictly to its left.
            want = size // 2
            lo, hi = 0, m - 1
            below_cnt = below_sum = 0
            while lo < hi:
                mid = (lo + hi) // 2
                c = cnt[left[b]] - cnt[left[a]]
                if want < c:
                    a, b, hi = left[a], left[b], mid
                else:
                    want -= c
                    below_cnt += c
                    below_sum += sm[left[b]] - sm[left[a]]
                    a, b, lo = right[a], right[b], mid + 1
            med = vals[lo]
            total = sm[roots[r + 1]] - sm[roots[l]]
            above_cnt = size - below_cnt
            above_sum = total - below_sum
            # Values equal to med contribute 0 on the "above" side.
            ops = (med * below_cnt - below_sum) + (above_sum - med * above_cnt)
            res.append(ops // k)
        return res
