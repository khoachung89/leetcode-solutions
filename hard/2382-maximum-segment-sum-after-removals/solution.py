from typing import List


class Solution:
    def maximumSegmentSum(self, nums: List[int], removeQueries: List[int]) -> List[int]:
        n = len(nums)
        parent = list(range(n))
        seg_sum = [0] * n          # sum of the segment whose root is i
        active = [False] * n       # has position i been put back yet?

        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]  # path halving
                x = parent[x]
            return x

        def union(a: int, b: int) -> int:
            ra, rb = find(a), find(b)
            parent[rb] = ra
            seg_sum[ra] += seg_sum[rb]
            return ra

        answer = [0] * n
        best = 0
        # Undo the removals from last to first; answer[i] is the best before
        # removal i is undone (i.e. after the first i + 1 removals).
        for i in range(n - 1, -1, -1):
            answer[i] = best
            p = removeQueries[i]
            active[p] = True
            seg_sum[p] = nums[p]
            root = p
            if p > 0 and active[p - 1]:
                root = union(p - 1, root)
            if p + 1 < n and active[p + 1]:
                root = union(root, p + 1)
            best = max(best, seg_sum[find(root)])
        return answer
