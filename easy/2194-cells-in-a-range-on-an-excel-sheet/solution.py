from typing import List


class Solution:
    def cellsInRange(self, s: str) -> List[str]:
        c1, r1, c2, r2 = s[0], s[1], s[3], s[4]  # format "<col><row>:<col><row>"
        return [
            chr(c) + chr(r)
            for c in range(ord(c1), ord(c2) + 1)  # columns outer: column-major order
            for r in range(ord(r1), ord(r2) + 1)
        ]
