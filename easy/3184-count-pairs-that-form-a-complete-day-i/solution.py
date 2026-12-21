from typing import List


class Solution:
    def countCompleteDayPairs(self, hours: List[int]) -> int:
        cnt = [0] * 24  # how many earlier hours have each remainder mod 24
        pairs = 0
        for h in hours:
            r = h % 24
            pairs += cnt[(24 - r) % 24]
            cnt[r] += 1
        return pairs
