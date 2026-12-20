class Solution:
    def minimumSwap(self, s1: str, s2: str) -> int:
        xy = yx = 0  # mismatches of the form (x over y) and (y over x)
        for a, b in zip(s1, s2):
            if a == "x" and b == "y":
                xy += 1
            elif a == "y" and b == "x":
                yx += 1
        if (xy + yx) % 2 == 1:
            return -1
        # two equal mismatches cost one swap; a leftover xy + yx pair costs two
        return xy // 2 + yx // 2 + 2 * (xy % 2)
