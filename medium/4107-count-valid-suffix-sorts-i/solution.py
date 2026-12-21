from typing import List


class Solution:
    def countSuffix(self, nums: List[int], target: List[int]) -> int:
        n = len(nums)
        # The whole arrays must hold the same multiset of values.
        cnt = {}
        for a, b in zip(nums, target):
            cnt[a] = cnt.get(a, 0) + 1
            cnt[b] = cnt.get(b, 0) - 1
        if any(cnt.values()):
            return 0
        # i must not exceed the common prefix length (and n - 1).
        lcp = 0
        while lcp < n and nums[lcp] == target[lcp]:
            lcp += 1
        hi = min(lcp, n - 1)
        # target[i:] must be non-increasing: i >= start of the last non-increasing run.
        lo = n - 1
        while lo > 0 and target[lo - 1] >= target[lo]:
            lo -= 1
        return max(0, hi - lo + 1)
