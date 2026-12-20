class Solution:
    def isRobotBounded(self, instructions: str) -> bool:
        x = y = 0
        dx, dy = 0, 1  # facing north
        for c in instructions:
            if c == "G":
                x += dx
                y += dy
            elif c == "L":
                dx, dy = -dy, dx
            else:  # "R"
                dx, dy = dy, -dx
        # Bounded iff back at the origin, or no longer facing north after one pass.
        return (x == 0 and y == 0) or (dx, dy) != (0, 1)
