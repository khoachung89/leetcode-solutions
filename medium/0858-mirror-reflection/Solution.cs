public class Solution
{
    public int MirrorReflection(int p, int q)
    {
        // Unfold the reflections into a grid of mirrored rooms. The ray first hits a corner after
        // climbing lcm(p, q): that is p/g room widths and q/g room heights, with g = gcd(p, q).
        int a = p, b = q;
        while (b != 0) (a, b) = (b, a % b);
        int widths = p / a;  // odd: ends on the east wall, even: back on the west wall
        int heights = q / a; // odd: ends at the top, even: at the bottom
        if (widths % 2 == 0) return 2; // west wall, top corner
        return heights % 2 == 1 ? 1 : 0;
    }
}
