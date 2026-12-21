from typing import List


class Solution:
    def maximumValueSum(self, nums: List[int], k: int, edges: List[List[int]]) -> int:
        # along a path, operations cancel on inner nodes: any even-size set of nodes can be flipped
        total = 0
        flips = 0
        min_loss = float("inf")
        for x in nums:
            y = x ^ k
            total += max(x, y)
            if y > x:
                flips += 1
            min_loss = min(min_loss, abs(x - y))
        return total - min_loss if flips % 2 else total
