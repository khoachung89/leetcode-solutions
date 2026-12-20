public class Solution
{
    public bool ValidSquare(int[] p1, int[] p2, int[] p3, int[] p4)
    {
        var pts = new[] { p1, p2, p3, p4 };
        // Squared lengths of all 6 segments between the 4 points (integers, no sqrt).
        var d = new List<long>();
        for (int i = 0; i < 4; i++)
            for (int j = i + 1; j < 4; j++)
            {
                long dx = pts[i][0] - pts[j][0], dy = pts[i][1] - pts[j][1];
                d.Add(dx * dx + dy * dy);
            }
        d.Sort();
        // 4 equal positive sides, 2 equal diagonals, diagonal^2 = 2 * side^2.
        return d[0] > 0 && d[0] == d[3] && d[4] == d[5] && d[4] == 2 * d[0];
    }
}
