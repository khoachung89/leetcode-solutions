from typing import List


class Solution:
    def numTimesAllBlue(self, flips: List[int]) -> int:
        # After step i the prefix is aligned exactly when the largest flipped
        # position equals the number of flips so far (i + 1).
        count = 0
        highest = 0
        for i, pos in enumerate(flips):
            highest = max(highest, pos)
            if highest == i + 1:
                count += 1
        return count
