from typing import List


class Solution:
    def minOperations(self, nums: List[int]) -> int:
        parent = {}

        def find(x):
            parent.setdefault(x, x)
            root = x
            while parent[root] != root:
                root = parent[root]
            while parent[x] != root:  # path compression
                parent[x], x = root, parent[x]
            return root

        ops = 0
        i, j = 0, len(nums) - 1
        while i < j:
            a, b = find(nums[i]), find(nums[j])
            if a != b:  # two value classes must become one: one replacement
                parent[a] = b
                ops += 1
            i += 1
            j -= 1
        return ops
