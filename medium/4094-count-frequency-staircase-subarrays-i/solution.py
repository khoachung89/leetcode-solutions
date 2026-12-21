from typing import List


class Solution:
    def countStaircase(self, nums: List[int]) -> int:
        n = len(nums)
        ans = 0
        for left in range(n):
            count = {}  # value -> occurrences in nums[left..right]
            rank = {}  # value -> order of first appearance (1-based)
            good = 0  # distinct values whose count equals their rank
            for right in range(left, n):
                v = nums[right]
                if v not in rank:
                    rank[v] = len(rank) + 1
                    count[v] = 0
                if count[v] == rank[v]:
                    good -= 1
                count[v] += 1
                if count[v] == rank[v]:
                    good += 1
                if good == len(rank):
                    ans += 1
        return ans
