from typing import List


class Solution:
    def sumOfThree(self, num: int) -> List[int]:
        # (x - 1) + x + (x + 1) = 3x, so num must be a multiple of 3.
        if num % 3 != 0:
            return []
        x = num // 3
        return [x - 1, x, x + 1]
