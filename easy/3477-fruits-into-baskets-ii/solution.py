from typing import List


class Solution:
    def numOfUnplacedFruits(self, fruits: List[int], baskets: List[int]) -> int:
        used = [False] * len(baskets)
        unplaced = 0
        for f in fruits:
            for j, cap in enumerate(baskets):
                if not used[j] and cap >= f:
                    used[j] = True
                    break
            else:
                unplaced += 1
        return unplaced
