from typing import List


class Solution:
    def smallestTrimmedNumbers(self, nums: List[str], queries: List[List[int]]) -> List[int]:
        n, length = len(nums), len(nums[0])
        order = list(range(n))
        # orders[t]: indices sorted by their last t digits, ties by index
        orders = [order]
        for pos in range(length - 1, -1, -1):
            buckets = [[] for _ in range(10)]
            for i in order:  # stable LSD radix pass on one digit
                buckets[ord(nums[i][pos]) - 48].append(i)
            order = [i for b in buckets for i in b]
            orders.append(order)
        return [orders[trim][k - 1] for k, trim in queries]
