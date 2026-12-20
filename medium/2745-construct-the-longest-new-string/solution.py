class Solution:
    def longestString(self, x: int, y: int, z: int) -> int:
        # "AA" and "BB" must alternate; "AB" blocks all fit together.
        pairs = 2 * min(x, y) + (1 if x != y else 0)
        return 2 * (pairs + z)
