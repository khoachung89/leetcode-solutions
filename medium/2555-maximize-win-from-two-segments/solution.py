from typing import List


class Solution:
    def maximizeWin(self, prizePositions: List[int], k: int) -> int:
        n = len(prizePositions)
        # best[i]: most prizes one segment can cover using only the first i prizes
        best = [0] * (n + 1)
        ans = 0
        left = 0
        for right in range(n):
            while prizePositions[right] - prizePositions[left] > k:
                left += 1
            window = right - left + 1
            ans = max(ans, window + best[left])
            best[right + 1] = max(best[right], window)
        return ans
