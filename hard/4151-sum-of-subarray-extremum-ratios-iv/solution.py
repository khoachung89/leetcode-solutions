from typing import List


class Solution:
    def extremumRatioSum(self, nums: List[int]) -> int:
        n = len(nums)
        # L[i], R[i]: nearest smaller element on each side (values are distinct),
        # so nums[i] is the minimum of exactly the subarrays inside (L[i], R[i]) that hold i
        L, R = [-1] * n, [n] * n
        st = []
        for i, x in enumerate(nums):
            while st and nums[st[-1]] > x:
                R[st.pop()] = i
            L[i] = st[-1] if st else -1
            st.append(i)
        # sparse table for range maximum
        sp = [nums[:]]
        j = 1
        while (1 << j) <= n:
            prev, h = sp[-1], 1 << (j - 1)
            sp.append([max(prev[k], prev[k + h]) for k in range(n - (1 << j) + 1)])
            j += 1

        def range_max(a, b):  # inclusive bounds
            k = (b - a + 1).bit_length() - 1
            return max(sp[k][a], sp[k][b - (1 << k) + 1])

        maxv = max(nums)
        pos = [-1] * (maxv + 1)
        for i, x in enumerate(nums):
            pos[x] = i
        # floor(mx / v) = number of k >= 1 with mx >= k * v. k = 1 counts every
        # subarray; each k >= 2 is a threshold T = k * v, answered offline by T.
        buckets = [[] for _ in range(maxv + 1)]
        total = 0
        for i, v in enumerate(nums):
            total += (i - L[i]) * (R[i] - i)
            top = range_max(L[i] + 1, R[i] - 1)
            for t in range(2 * v, top + 1, v):
                buckets[t].append(i)
        # Positions with value < T are deleted; DSU finds the nearest kept one.
        left = list(range(n + 1))  # over x + 1, so 0 means "none on the left"
        right = list(range(n + 1))  # over x, so n means "none on the right"

        def find(par, x):
            root = x
            while par[root] != root:
                root = par[root]
            while par[x] != root:
                par[x], x = root, par[x]
            return root

        for t in range(2, maxv + 1):
            p = pos[t - 1]
            if p >= 0:  # value t - 1 drops below the threshold
                left[p + 1] = p
                right[p] = p + 1
            for i in buckets[t]:
                a = max(L[i], find(left, i + 1) - 1)  # nearest index left of i with value >= t
                b = min(R[i], find(right, i))  # nearest index right of i with value >= t
                total += (i - L[i]) * (R[i] - i) - (i - a) * (b - i)
        return total
