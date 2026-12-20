from math import gcd


class Solution:
    def mirrorReflection(self, p: int, q: int) -> int:
        # Unfold the reflections into a grid of mirrored rooms. The ray first hits a corner after
        # climbing lcm(p, q): that is p/g room widths and q/g room heights, with g = gcd(p, q).
        g = gcd(p, q)
        widths = p // g   # odd: ends on the east wall, even: back on the west wall
        heights = q // g  # odd: ends at the top, even: at the bottom
        if widths % 2 == 0:
            return 2  # west wall, top corner (heights is odd since both cannot be even)
        return 1 if heights % 2 == 1 else 0
