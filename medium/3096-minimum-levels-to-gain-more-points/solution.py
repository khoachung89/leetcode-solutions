from typing import List


class Solution:
    def minimumLevels(self, possible: List[int]) -> int:
        total = sum(1 if p else -1 for p in possible)
        alice = 0
        # Alice takes levels 0..i-1, Bob the rest; both must play at least one level
        for i in range(1, len(possible)):
            alice += 1 if possible[i - 1] else -1
            if alice > total - alice:
                return i
        return -1
