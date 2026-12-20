from typing import List


class Solution:
    def maximizeXor(self, nums: List[int], queries: List[List[int]]) -> List[int]:
        BITS = 30  # values are below 2^30
        nums = sorted(nums)
        order = sorted(range(len(queries)), key=lambda i: queries[i][1])
        # Binary trie in flat arrays: child[b][node] (0 = no child; node 0 is the root).
        child = [[0], [0]]
        ans = [-1] * len(queries)
        j = 0
        for qi in order:
            x, limit = queries[qi]
            # Insert every number allowed by this query's limit.
            while j < len(nums) and nums[j] <= limit:
                node = 0
                v = nums[j]
                for b in range(BITS - 1, -1, -1):
                    bit = (v >> b) & 1
                    if child[bit][node] == 0:
                        child[0].append(0)
                        child[1].append(0)
                        child[bit][node] = len(child[0]) - 1
                    node = child[bit][node]
                j += 1
            if j == 0:
                continue  # no element is small enough
            node = 0
            best = 0
            for b in range(BITS - 1, -1, -1):
                want = ((x >> b) & 1) ^ 1  # the opposite bit makes this XOR bit 1
                if child[want][node]:
                    best |= 1 << b
                    node = child[want][node]
                else:
                    node = child[want ^ 1][node]
            ans[qi] = best
        return ans
