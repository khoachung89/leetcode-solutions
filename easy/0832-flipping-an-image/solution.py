from typing import List


class Solution:
    def flipAndInvertImage(self, image: List[List[int]]) -> List[List[int]]:
        for row in image:
            lo, hi = 0, len(row) - 1
            while lo <= hi:
                # Swap the mirrored pair and invert both (the middle cell is inverted once).
                row[lo], row[hi] = row[hi] ^ 1, row[lo] ^ 1
                lo += 1
                hi -= 1
        return image
