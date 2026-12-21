class Solution:
    def canBeEqual(self, s1: str, s2: str) -> bool:
        # Swaps with distance 2 only mix positions {0, 2} and {1, 3}.
        def same(a: str, b: str, c: str, d: str) -> bool:
            return (a == c and b == d) or (a == d and b == c)

        return same(s1[0], s1[2], s2[0], s2[2]) and same(s1[1], s1[3], s2[1], s2[3])
