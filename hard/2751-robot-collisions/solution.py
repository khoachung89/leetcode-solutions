from typing import List


class Solution:
    def survivedRobotsHealths(self, positions: List[int], healths: List[int], directions: str) -> List[int]:
        h = healths[:]
        order = sorted(range(len(positions)), key=lambda i: positions[i])
        stack = []  # indices of right-moving robots still alive, left to right
        for i in order:
            if directions[i] == "R":
                stack.append(i)
                continue
            # robot i moves left: fight the right-movers waiting on its left
            while h[i] > 0 and stack:
                j = stack[-1]
                if h[j] < h[i]:
                    stack.pop()
                    h[j] = 0
                    h[i] -= 1
                elif h[j] > h[i]:
                    h[i] = 0
                    h[j] -= 1
                else:
                    stack.pop()
                    h[i] = h[j] = 0
        return [v for v in h if v > 0]
