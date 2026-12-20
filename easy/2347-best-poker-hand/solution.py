from typing import List


class Solution:
    def bestHand(self, ranks: List[int], suits: List[str]) -> str:
        if len(set(suits)) == 1:
            return "Flush"
        count = {}
        for r in ranks:
            count[r] = count.get(r, 0) + 1
        most = max(count.values())
        if most >= 3:
            return "Three of a Kind"
        if most == 2:
            return "Pair"
        return "High Card"
