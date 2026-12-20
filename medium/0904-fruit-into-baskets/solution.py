from typing import List


class Solution:
    def totalFruit(self, fruits: List[int]) -> int:
        count = {}  # fruit type -> how many in the window
        left = best = 0
        for right, f in enumerate(fruits):
            count[f] = count.get(f, 0) + 1
            while len(count) > 2:  # three types: shrink from the left
                g = fruits[left]
                count[g] -= 1
                if count[g] == 0:
                    del count[g]
                left += 1
            best = max(best, right - left + 1)
        return best
