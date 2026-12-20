from typing import List


class Solution:
    def circularGameLosers(self, n: int, k: int) -> List[int]:
        got = [False] * n  # got[i]: friend i + 1 has held the ball
        pos, step = 0, 1
        while not got[pos]:
            got[pos] = True
            pos = (pos + step * k) % n
            step += 1
        return [i + 1 for i in range(n) if not got[i]]
