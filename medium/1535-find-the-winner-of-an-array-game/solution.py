from typing import List


class Solution:
    def getWinner(self, arr: List[int], k: int) -> int:
        champion = arr[0]
        wins = 0
        for x in arr[1:]:
            if x > champion:
                champion = x
                wins = 1
            else:
                wins += 1
            if wins == k:
                return champion
        # After one pass the champion is the maximum, which never loses again.
        return champion
