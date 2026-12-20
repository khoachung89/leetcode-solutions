from typing import List


class Solution:
    def executeInstructions(self, n: int, startPos: List[int], s: str) -> List[int]:
        moves = {"L": (0, -1), "R": (0, 1), "U": (-1, 0), "D": (1, 0)}
        m = len(s)
        answer = []
        for i in range(m):
            r, c = startPos
            count = 0
            for j in range(i, m):
                dr, dc = moves[s[j]]
                r += dr
                c += dc
                if not (0 <= r < n and 0 <= c < n):
                    break
                count += 1
            answer.append(count)
        return answer
