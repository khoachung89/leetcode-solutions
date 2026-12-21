class Solution:
    def rearrangeString(self, s: str, x: str, y: str) -> str:
        # Every y first, then the other letters, then every x.
        ys = y * s.count(y)
        xs = x * s.count(x)
        middle = "".join(c for c in s if c != x and c != y)
        return ys + middle + xs
