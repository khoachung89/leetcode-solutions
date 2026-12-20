from typing import List


class Solution:
    def removeBoxes(self, boxes: List[int]) -> int:
        n = len(boxes)
        # memo[l][r][k]: best score for boxes[l..r] when k extra boxes of colour
        # boxes[l] are already glued to the left of l. 0 means "not computed"
        # (every real answer is >= 1 because the range is non-empty).
        memo = [[[0] * n for _ in range(n)] for _ in range(n)]

        def best(l: int, r: int, k: int) -> int:
            if l > r:
                return 0
            # Absorb a run of equal boxes at the left end into k.
            while l < r and boxes[l + 1] == boxes[l]:
                l += 1
                k += 1
            if memo[l][r][k]:
                return memo[l][r][k]
            # Option 1: remove boxes[l] with its k glued boxes now.
            res = (k + 1) * (k + 1) + best(l + 1, r, 0)
            # Option 2: clear boxes[l+1..m-1] first so boxes[l] joins boxes[m].
            for m in range(l + 2, r + 1):
                if boxes[m] == boxes[l] and boxes[m - 1] != boxes[m]:
                    res = max(res, best(l + 1, m - 1, 0) + best(m, r, k + 1))
            memo[l][r][k] = res
            return res

        return best(0, n - 1, 0)
