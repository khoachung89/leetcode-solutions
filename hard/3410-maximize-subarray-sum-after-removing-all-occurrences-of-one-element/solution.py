from typing import List


class Solution:
    def maxSubarraySum(self, nums: List[int]) -> int:
        top = max(nums)
        if top < 0:
            return top  # removing never beats the single largest element
        n = len(nums)
        size = 1
        while size < n:
            size *= 2
        # each node: total, best prefix, best suffix, best subarray (empty parts allowed for
        # prefix/suffix; best is >= 0 here, which is safe because some element is >= 0)
        tot = [0] * (2 * size)
        pre = [0] * (2 * size)
        suf = [0] * (2 * size)
        best = [0] * (2 * size)

        def setleaf(i, v):
            p = size + i
            tot[p] = v
            pre[p] = suf[p] = best[p] = max(v, 0)
            p //= 2
            while p:
                l, r = 2 * p, 2 * p + 1
                tot[p] = tot[l] + tot[r]
                pre[p] = max(pre[l], tot[l] + pre[r])
                suf[p] = max(suf[r], tot[r] + suf[l])
                best[p] = max(best[l], best[r], suf[l] + pre[r])
                p //= 2

        for i, v in enumerate(nums):
            setleaf(i, v)
        ans = best[1]
        positions = {}
        for i, v in enumerate(nums):
            if v < 0:
                positions.setdefault(v, []).append(i)
        for v, idx in positions.items():
            for i in idx:
                setleaf(i, 0)  # deleting v is the same as turning it into 0
            ans = max(ans, best[1])
            for i in idx:
                setleaf(i, v)
        return ans
