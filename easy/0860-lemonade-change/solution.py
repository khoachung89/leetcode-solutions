from typing import List


class Solution:
    def lemonadeChange(self, bills: List[int]) -> bool:
        fives = tens = 0  # twenties are never useful as change
        for bill in bills:
            if bill == 5:
                fives += 1
            elif bill == 10:
                if fives == 0:
                    return False
                fives -= 1
                tens += 1
            elif tens > 0 and fives > 0:
                # Pay 15 with a 10 and a 5: keep the more flexible 5s.
                tens -= 1
                fives -= 1
            elif fives >= 3:
                fives -= 3
            else:
                return False
        return True
