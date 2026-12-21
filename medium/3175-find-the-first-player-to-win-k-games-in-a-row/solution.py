from typing import List


class Solution:
    def findWinningPlayer(self, skills: List[int], k: int) -> int:
        cur, wins = 0, 0  # current champion and its streak
        for i in range(1, len(skills)):
            if skills[i] > skills[cur]:
                cur, wins = i, 1
            else:
                wins += 1
            if wins == k:
                return cur
        return cur  # the strongest player: nobody can beat them afterwards
