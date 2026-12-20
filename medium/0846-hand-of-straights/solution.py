from collections import Counter
from typing import List


class Solution:
    def isNStraightHand(self, hand: List[int], groupSize: int) -> bool:
        if len(hand) % groupSize != 0:
            return False
        count = Counter(hand)
        for start in sorted(count):
            need = count[start]
            if need == 0:
                continue
            # the smallest card left must start `need` groups start, start+1, ..., start+groupSize-1
            for v in range(start, start + groupSize):
                if count[v] < need:
                    return False
                count[v] -= need
        return True
