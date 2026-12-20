from typing import List


class Solution:
    def timeRequiredToBuy(self, tickets: List[int], k: int) -> int:
        need = tickets[k]
        total = 0
        for i, t in enumerate(tickets):
            # people up to k buy at most `need` tickets before k finishes;
            # people behind k get one round fewer
            total += min(t, need if i <= k else need - 1)
        return total
