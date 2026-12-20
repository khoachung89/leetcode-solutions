from typing import List


class Solution:
    def minCost(self, nums: List[int], x: int) -> int:
        n = len(nums)
        best_cost = nums[:]  # cheapest price seen so far for each type
        answer = sum(best_cost)  # zero rotations
        for k in range(1, n):
            for i in range(n):
                # After k rotations, type i can also be bought at index (i + k) % n.
                price = nums[(i + k) % n]
                if price < best_cost[i]:
                    best_cost[i] = price
            answer = min(answer, k * x + sum(best_cost))
        return answer
