from typing import List


class Solution:
    def evenSumSubgraphs(self, nums: List[int], edges: List[List[int]]) -> int:
        n = len(nums)
        adj = [0] * n  # adj[i]: bitmask of the neighbours of i
        for u, v in edges:
            adj[u] |= 1 << v
            adj[v] |= 1 << u
        ones = 0  # bitmask of the nodes whose value is 1
        for i, v in enumerate(nums):
            if v == 1:
                ones |= 1 << i
        count = 0
        for mask in range(1, 1 << n):
            if bin(mask & ones).count("1") % 2 == 1:
                continue
            # Flood fill inside mask from its lowest node.
            reached = mask & -mask
            frontier = reached
            while frontier:
                low = frontier & -frontier
                frontier ^= low
                new = adj[low.bit_length() - 1] & mask & ~reached
                reached |= new
                frontier |= new
            if reached == mask:
                count += 1
        return count
