class Solution:
    def maxDistance(self, s: str, k: int) -> int:
        north = south = east = west = 0
        best = 0
        for i, ch in enumerate(s):
            if ch == "N":
                north += 1
            elif ch == "S":
                south += 1
            elif ch == "E":
                east += 1
            else:
                west += 1
            dist = abs(north - south) + abs(east - west)
            # each change turns a step that walks back into one that walks away: +2,
            # but the distance can never exceed the number of steps taken
            best = max(best, min(dist + 2 * k, i + 1))
        return best
