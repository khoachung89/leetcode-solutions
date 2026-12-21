from typing import List


class Solution:
    def longestBalanced(self, nums: List[int]) -> int:
        n = len(nums)
        size = 4 * n
        mn = [0] * size
        mx = [0] * size
        lz = [0] * size

        def apply(node: int, v: int) -> None:
            mn[node] += v
            mx[node] += v
            lz[node] += v

        def push(node: int) -> None:
            if lz[node]:
                apply(2 * node, lz[node])
                apply(2 * node + 1, lz[node])
                lz[node] = 0

        def update(node: int, lo: int, hi: int, l: int, r: int, v: int) -> None:
            if r < lo or hi < l:
                return
            if l <= lo and hi <= r:
                apply(node, v)
                return
            push(node)
            mid = (lo + hi) // 2
            update(2 * node, lo, mid, l, r, v)
            update(2 * node + 1, mid + 1, hi, l, r, v)
            mn[node] = min(mn[2 * node], mn[2 * node + 1])
            mx[node] = max(mx[2 * node], mx[2 * node + 1])

        def leftmost_zero(node: int, lo: int, hi: int, r: int) -> int:
            # first index l <= r with f[l] == 0; f changes by at most 1 between
            # neighbours, so a fully covered node holds a zero iff min <= 0 <= max
            if lo > r:
                return -1
            if hi <= r and (mn[node] > 0 or mx[node] < 0):
                return -1
            if lo == hi:
                return lo
            push(node)
            mid = (lo + hi) // 2
            res = leftmost_zero(2 * node, lo, mid, r)
            if res != -1:
                return res
            return leftmost_zero(2 * node + 1, mid + 1, hi, r)

        last = {}
        best = 0
        for r, x in enumerate(nums):
            prev = last.get(x, -1)
            last[x] = r
            # f[l] = distinct evens - distinct odds in nums[l..r]
            update(1, 0, n - 1, prev + 1, r, 1 if x % 2 == 0 else -1)
            l = leftmost_zero(1, 0, n - 1, r)
            if l != -1 and r - l + 1 > best:
                best = r - l + 1
        return best
