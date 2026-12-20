class Solution:
    def minFlips(self, a: int, b: int, c: int) -> int:
        flips = 0
        while a or b or c:
            x, y, z = a & 1, b & 1, c & 1
            if z:
                flips += 1 if x == 0 and y == 0 else 0  # need at least one 1
            else:
                flips += x + y  # every 1 must become 0
            a, b, c = a >> 1, b >> 1, c >> 1
        return flips
