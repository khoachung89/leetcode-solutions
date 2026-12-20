public class Solution
{
    public IList<IList<int>> QueensAttacktheKing(int[][] queens, int[] king)
    {
        var occupied = new bool[8, 8];
        foreach (var q in queens) occupied[q[0], q[1]] = true;
        var result = new List<IList<int>>();
        for (int dr = -1; dr <= 1; dr++)
        {
            for (int dc = -1; dc <= 1; dc++)
            {
                if (dr == 0 && dc == 0) continue;
                int r = king[0] + dr, c = king[1] + dc;
                while (r >= 0 && r < 8 && c >= 0 && c < 8)
                {
                    if (occupied[r, c])
                    {
                        result.Add(new List<int> { r, c }); // the first queen on this ray blocks the rest
                        break;
                    }
                    r += dr;
                    c += dc;
                }
            }
        }
        return result;
    }
}
