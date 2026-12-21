from bisect import bisect_left
from typing import List


class Solution:
    def shadowPairs(self, nums: List[int]) -> int:
        # Pair (i, j) is valid when nums[i] < nums[j] and the open box
        # (i, j) x (nums[i], nums[j]) holds no point (k, nums[k]).
        n = len(nums)
        vals = sorted(set(nums))
        m = len(vals)
        rank = [bisect_left(vals, x) for x in nums]
        tree = [0] * (m + 1)
        log = m.bit_length()

        def add(r: int, d: int) -> None:
            r += 1
            while r <= m:
                tree[r] += d
                r += r & -r

        def below(r: int) -> int:  # number of stored ranks < r
            s = 0
            while r > 0:
                s += tree[r]
                r -= r & -r
            return s

        def kth(k: int) -> int:  # rank of the k-th smallest stored rank (1-based k)
            pos = 0
            for j in range(log, -1, -1):
                nxt = pos + (1 << j)
                if nxt <= m and tree[nxt] < k:
                    pos = nxt
                    k -= tree[nxt]
            return pos

        def solve(lo: int, hi: int) -> int:
            if hi - lo < 2:
                return 0
            mid = (lo + hi) // 2
            res = solve(lo, mid) + solve(mid, hi)
            # Left point i: cap[i] = smallest rank > rank[i] among left points after i
            # (m if none). A partner on the right must have rank <= cap[i].
            left = []
            for i in range(mid - 1, lo - 1, -1):
                c = below(rank[i] + 1)
                cap = kth(c + 1) if c < mid - 1 - i else m
                left.append((cap, rank[i]))
                add(rank[i], 1)
            for i in range(lo, mid):
                add(rank[i], -1)
            # Right point j: floor[j] = largest rank < rank[j] among right points before j
            # (0 if none). A partner on the left must have rank >= floor[j].
            right = []
            for j in range(mid, hi):
                c = below(rank[j])
                right.append((rank[j], kth(c) if c > 0 else 0))
                add(rank[j], 1)
            for j in range(mid, hi):
                add(rank[j], -1)
            # Count pairs with floor[j] <= rank[i] < rank[j] <= cap[i]:
            # sweep right points by rank descending, activating left points with cap >= rank[j].
            left.sort(reverse=True)
            right.sort(reverse=True)
            k = 0
            active = []
            for b, floor in right:
                while k < len(left) and left[k][0] >= b:
                    add(left[k][1], 1)
                    active.append(left[k][1])
                    k += 1
                if b > floor:
                    res += below(b) - below(floor)
            for r in active:
                add(r, -1)
            return res

        return solve(0, n)
