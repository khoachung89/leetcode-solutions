from typing import List


class Solution:
    def stoneGameIX(self, stones: List[int]) -> bool:
        cnt = [0, 0, 0]
        for s in stones:
            cnt[s % 3] += 1
        if cnt[0] % 2 == 0:
            # Zeros cancel out in pairs: Alice needs both residues 1 and 2 to start.
            return cnt[1] >= 1 and cnt[2] >= 1
        # An odd number of zeros hands one extra tempo to Bob.
        return abs(cnt[1] - cnt[2]) > 2
