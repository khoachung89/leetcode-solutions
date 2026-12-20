from typing import List


class Solution:
    def numOfBurgers(self, tomatoSlices: int, cheeseSlices: int) -> List[int]:
        # 4j + 2s = tomato and j + s = cheese  =>  j = (tomato - 2 * cheese) / 2
        diff = tomatoSlices - 2 * cheeseSlices
        if diff < 0 or diff % 2 != 0:
            return []
        jumbo = diff // 2
        small = cheeseSlices - jumbo
        if small < 0:
            return []
        return [jumbo, small]
