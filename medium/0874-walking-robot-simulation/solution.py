from typing import List


class Solution:
    def robotSim(self, commands: List[int], obstacles: List[List[int]]) -> int:
        blocked = {(x, y) for x, y in obstacles}
        dx = (0, 1, 0, -1)  # north, east, south, west
        dy = (1, 0, -1, 0)
        x = y = d = 0
        best = 0
        for c in commands:
            if c == -2:
                d = (d + 3) % 4  # turn left
            elif c == -1:
                d = (d + 1) % 4  # turn right
            else:
                for _ in range(c):
                    nx, ny = x + dx[d], y + dy[d]
                    if (nx, ny) in blocked:
                        break  # stay in front of the obstacle, skip the rest of this command
                    x, y = nx, ny
                best = max(best, x * x + y * y)
        return best
