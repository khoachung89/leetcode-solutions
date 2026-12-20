import random
from collections import defaultdict
from typing import List


class Solution:
    def __init__(self, nums: List[int]):
        # value -> every index where it occurs, built once in O(n)
        self.where = defaultdict(list)
        for i, x in enumerate(nums):
            self.where[x].append(i)

    def pick(self, target: int) -> int:
        idxs = self.where[target]  # the target is guaranteed to occur
        return idxs[random.randrange(len(idxs))]
