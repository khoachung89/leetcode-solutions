from typing import List


class Solution:
    def maximumCoins(self, coins: List[List[int]], k: int) -> int:
        def best_from_left_ends(segs):
            # windows [l, l + k - 1] that start at the left end of some segment
            segs.sort()
            n = len(segs)
            ans = cur = 0  # cur: coins of the whole segments i..j-1
            j = 0
            for i, (l, r, c) in enumerate(segs):
                end = l + k - 1
                if j < i:
                    j, cur = i, 0
                while j < n and segs[j][1] <= end:
                    cur += (segs[j][1] - segs[j][0] + 1) * segs[j][2]
                    j += 1
                part = (end - segs[j][0] + 1) * segs[j][2] if j < n and segs[j][0] <= end else 0
                ans = max(ans, cur + part)
                if j > i:
                    cur -= (r - l + 1) * c  # segment i leaves the window
            return ans

        # an optimal window can be slid until it starts at a segment's left end or ends at
        # a segment's right end; mirror the line to handle the second case the same way
        mirrored = [[-r, -l, c] for l, r, c in coins]
        return max(best_from_left_ends([s[:] for s in coins]), best_from_left_ends(mirrored))
