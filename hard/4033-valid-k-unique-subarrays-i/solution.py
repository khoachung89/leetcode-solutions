from typing import List

MASK = 0xFFFFFFFF


def _mix(x: int, seed: int) -> int:
    # murmur3 finalizer on 32 bits: a fixed pseudo-random label for each value
    z = (x * 0x9E3779B1 + seed) & MASK
    z = ((z ^ (z >> 16)) * 0x85EBCA6B) & MASK
    z = ((z ^ (z >> 13)) * 0xC2B2AE35) & MASK
    return z ^ (z >> 16)


class Solution:
    def validSubarrays(self, nums: List[int], k: int, queries: List[List[int]]) -> List[bool]:
        n = len(nums)
        # prefix XOR of 64-bit labels: a range has only even counts iff the two prefixes match
        pref = [0] * (n + 1)
        for i, x in enumerate(nums):
            pref[i + 1] = pref[i] ^ ((_mix(x, 0x1234567) << 32) | _mix(x, 0x7654321))

        # offline distinct count: sweep right ends, keep a 1 only at the last occurrence of each value
        tree = [0] * (n + 1)

        def add(i: int, v: int) -> None:
            i += 1
            while i <= n:
                tree[i] += v
                i += i & -i

        def prefix(i: int) -> int:  # sum of positions 0..i-1
            s = 0
            while i > 0:
                s += tree[i]
                i -= i & -i
            return s

        order = sorted(range(len(queries)), key=lambda q: queries[q][1])
        last = {}
        ans = [False] * len(queries)
        r = -1
        for q in order:
            lo, hi = queries[q]
            while r < hi:
                r += 1
                x = nums[r]
                if x in last:
                    add(last[x], -1)
                last[x] = r
                add(r, 1)
            if pref[lo] == pref[hi + 1]:
                ans[q] = prefix(hi + 1) - prefix(lo) == k
        return ans
