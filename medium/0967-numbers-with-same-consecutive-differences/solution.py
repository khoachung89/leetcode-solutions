from typing import List


class Solution:
    def numsSameConsecDiff(self, n: int, k: int) -> List[int]:
        # Grow all valid numbers one digit at a time (BFS by length).
        level = list(range(1, 10))  # no leading zero
        for _ in range(n - 1):
            nxt = []
            for num in level:
                last = num % 10
                for d in {last - k, last + k}:  # a set, so k = 0 gives one child
                    if 0 <= d <= 9:
                        nxt.append(num * 10 + d)
            level = nxt
        return level
