public class Solution
{
    public int MaxDistance(string moves)
    {
        int u = 0, d = 0, l = 0, r = 0, free = 0;
        foreach (char c in moves)
        {
            if (c == 'U') u++;
            else if (c == 'D') d++;
            else if (c == 'L') l++;
            else if (c == 'R') r++;
            else free++;
        }
        // Fixed moves give a net vector; every '_' can always push one unit further away.
        return Math.Abs(u - d) + Math.Abs(l - r) + free;
    }
}
