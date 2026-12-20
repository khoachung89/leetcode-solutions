from collections import Counter
from typing import List


class Solution:
    def minimumRounds(self, tasks: List[int]) -> int:
        rounds = 0
        for c in Counter(tasks).values():
            if c == 1:
                return -1
            rounds += (c + 2) // 3
        return rounds
