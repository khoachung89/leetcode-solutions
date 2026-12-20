import random
from typing import List


class Solution:
    def __init__(self, nums: List[int]):
        self.original = list(nums)

    def reset(self) -> List[int]:
        return list(self.original)

    def shuffle(self) -> List[int]:
        # Fisher-Yates: fill positions from the end, each with a uniform pick among the items not placed yet.
        a = list(self.original)
        for i in range(len(a) - 1, 0, -1):
            j = random.randint(0, i)  # 0..i inclusive; i itself means "stay"
            a[i], a[j] = a[j], a[i]
        return a
