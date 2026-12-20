class Solution:
    def countAsterisks(self, s: str) -> int:
        inside = False  # True between the first and second bar of a pair
        count = 0
        for ch in s:
            if ch == "|":
                inside = not inside
            elif ch == "*" and not inside:
                count += 1
        return count
