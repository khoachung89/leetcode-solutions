from typing import List


class Solution:
    def largestOverlap(self, img1: List[List[int]], img2: List[List[int]]) -> int:
        n = len(img1)
        ones1 = [(r, c) for r in range(n) for c in range(n) if img1[r][c]]
        ones2 = [(r, c) for r in range(n) for c in range(n) if img2[r][c]]
        # Every pair of ones votes for the shift that would put the first on the second.
        # Shifts lie in [-(n-1), n-1] per axis; encode one as a single integer.
        width = 2 * n
        votes = [0] * (width * width)
        best = 0
        for r1, c1 in ones1:
            for r2, c2 in ones2:
                key = (r2 - r1 + n) * width + (c2 - c1 + n)
                votes[key] += 1
                if votes[key] > best:
                    best = votes[key]
        return best
