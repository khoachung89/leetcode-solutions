from typing import List


class Solution:
    def canPlaceFlowers(self, flowerbed: List[int], n: int) -> bool:
        m = len(flowerbed)
        prev_planted = False  # whether the plot just before i holds a flower (after our plantings)
        i = 0
        while i < m and n > 0:
            if flowerbed[i] == 1:
                prev_planted = True
            else:
                next_empty = i + 1 == m or flowerbed[i + 1] == 0
                if not prev_planted and next_empty:
                    n -= 1  # plant here greedily
                    prev_planted = True
                else:
                    prev_planted = False
            i += 1
        return n <= 0
