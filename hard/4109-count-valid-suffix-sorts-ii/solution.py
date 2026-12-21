from typing import List


class Solution:
    def countSuffix(self, nums: List[int], target: List[int]) -> List[int]:
        n, m = len(nums), len(target)
        # Z-function of nums + [sep] + target gives, for each window start k,
        # the common prefix length of nums and target[k:].
        s = nums + [-1] + target
        tot = len(s)
        z = [0] * tot
        l = r = 0
        for i in range(1, tot):
            if i < r:
                z[i] = min(r - i, z[i - l])
            while i + z[i] < tot and s[z[i]] == s[i + z[i]]:
                z[i] += 1
            if i + z[i] > r:
                l, r = i, i + z[i]
        # run_start[j]: start of the non-increasing run of target that ends at j.
        run_start = [0] * m
        for j in range(1, m):
            run_start[j] = run_start[j - 1] if target[j - 1] >= target[j] else j
        # Sliding multiset comparison of nums with target[k:k+n].
        diff = {}
        for v in nums:
            diff[v] = diff.get(v, 0) + 1
        bad = len(diff)

        def add(v, d):
            nonlocal bad
            old = diff.get(v, 0)
            new = old + d
            diff[v] = new
            if old == 0:
                bad += 1
            elif new == 0:
                bad -= 1

        for j in range(n):
            add(target[j], -1)
        ans = [0] * (m - n + 1)
        for k in range(m - n + 1):
            if k > 0:
                add(target[k - 1], 1)
                add(target[k + n - 1], -1)
            if bad == 0:
                hi = min(z[n + 1 + k], n - 1)
                lo = max(run_start[k + n - 1], k) - k
                ans[k] = max(0, hi - lo + 1)
        return ans
