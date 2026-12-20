from typing import List


class Solution:
    def lengthOfLIS(self, nums: List[int], k: int) -> int:
        size = 1
        top = max(nums)
        while size <= top:
            size *= 2
        tree = [0] * (2 * size)  # tree[size + v] = best length ending with value v

        def query(lo: int, hi: int) -> int:  # max over values lo..hi inclusive
            res = 0
            lo += size
            hi += size + 1
            while lo < hi:
                if lo & 1:
                    res = max(res, tree[lo])
                    lo += 1
                if hi & 1:
                    hi -= 1
                    res = max(res, tree[hi])
                lo //= 2
                hi //= 2
            return res

        best = 0
        for v in nums:
            cur = query(max(0, v - k), v - 1) + 1
            best = max(best, cur)
            i = size + v
            if tree[i] < cur:
                tree[i] = cur
                i //= 2
                while i:
                    tree[i] = max(tree[2 * i], tree[2 * i + 1])
                    i //= 2
        return best
